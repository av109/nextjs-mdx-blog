import localBooks from "./books.json";
import Image from "next/image";
import {
  loadPageChunk,
  queryCollection,
  getCollectionSchemaNameIndex,
} from "./notion";

export async function Books() {
  const books = await getData();
  return (
    <div className="books grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-10 px-5 mb-10">
      {books.map((book, i) => (
        <Book key={book.URL} priority={i < 10} {...book} />
      ))}
    </div>
  );
}

async function getData() {
  const pageId = process.env.NOTION_PAGE_ID;
  if (!pageId) return localBooks.map(book => ({...book, ASIN: book.URL.match(/\/dp\/([A-Z0-9]{10})/i)?.[1]}));
  const {
    recordMap: { collection, collection_view },
  } = await loadPageChunk({
    pageId: pageId,
    chunkNumber: 0,
    limit: 50,
    verticalColumns: false,
    cursor: {
      stack: [
        [
          {
            table: "block",
            id: pageId,
            index: 0,
          },
        ],
      ],
    },
  });

  const [collectionId] = Object.keys(collection);
  const collectionSchema: any = getCollectionSchemaNameIndex(
    collection[collectionId].value.value.schema
  );

  const [viewId] = Object.keys(collection_view);

  const {
    result: { reducerResults },
    recordMap: { block: blocks },
  } = await queryCollection({
    collectionId,
    collectionViewId: viewId,
    query: {},
    loader: {
      type: "reducer",
      reducers: {
        collection_group_results: { type: "results", limit: 200 },
      },
      searchQuery: "",
      userTimeZone: "America/Los_Angeles",
    },
  });

  const blockIds: string[] =
    reducerResults.collection_group_results.blockIds ?? [];

  function toPlainText(val: [Array<string | [unknown, string]>]) {
    return val[0]
      .map(v => {
        if (typeof v === "string") {
          return v;
        } else if (Array.isArray(v)) {
          return v[1];
        }
        return "";
      })
      .join(" ")
      .trim();
  }

  return blockIds
    .map(blockId => {
      const blockData = blocks[blockId];
      if (!blockData) {
        console.warn(`missing block data for "${blockId}"`);
        return null;
      }

      const props = blockData.value?.value?.properties ?? blockData.value?.properties;
      if (!props) return null;

      const indexedData: any = {};
      for (const key in collectionSchema) {
        indexedData[key] = props[collectionSchema[key]];
      }
      return indexedData;
    })
    .map(book => {
      if (!book) return null;

      book.URL = toPlainText(book.URL);
      book.Image = book.Image ? toPlainText(book.Image) : null;

      const ASIN = book.URL.match(/dp\/(.*)\/?$/);
      if (ASIN) {
        book.ASIN = ASIN[1];
      }

      book.Name = toPlainText(book.Name);

      book.Votes = Number(book.Votes);
      if (isNaN(book.Votes)) {
        book.Votes = 1;
      }

      return book;
    })
    .filter(Boolean) as any[];
}

interface BookProps {
  URL: string;
  Name: string;
  Image?: string | null;
  ASIN?: string;
  Votes: number;
  priority?: boolean;
}

function Book({
  URL,
  Name,
  Image: ImageURL,
  ASIN,
  Votes,
  priority = false,
}: BookProps) {
  return (
    <main className="text-sm flex flex-col items-center bg-neutral-100 dark:bg-[#333]">
      <a
        href={URL}
        target="_blank"
        className="flex flex-col items-center p-4 text-center"
      >
        <span className="w-40 h-60 bg-center bg-cover mb-2 relative">
          <Image
            alt={Name}
            fill sizes="160px"
            style={{ objectFit: "contain" }}
            priority={priority}
            src={
              ImageURL ||
              `https://images-na.ssl-images-amazon.com/images/P/${ASIN}._LZZZZZZZ_.jpg`
            }
          />
        </span>
        <span className="flex flex-row items-center">
          <span className="inline-block font-medium">{Name}</span>
          {Votes > 1 && (
            <span className="inline-block text-neutral-800 bg-neutral-200 dark:bg-[#222] dark:text-white text-xs py-1 px-2 ml-2 rounded-full whitespace-nowrap">
              🔥 {Votes}
            </span>
          )}
        </span>
      </a>
    </main>
  );
}
