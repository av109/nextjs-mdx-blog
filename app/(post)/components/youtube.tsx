"use client";
import YT from "react-youtube";

export function YouTube(props: any) {
  return (
    <span className="block my-5">
      <YT {...props} videoId={props.videoId ?? props.id} opts={{width:"100%", ...props.opts}} />
    </span>
  );
}
