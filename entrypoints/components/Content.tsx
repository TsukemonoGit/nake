import { className } from "@/utils/util";
import CopyButton from "./CopyButton";
import { Show, type Accessor } from "solid-js";

export default function Content({
  content,
  title,
  link = true,
}: {
  content: Accessor<string> | string;
  title?: string;
  link?: boolean;
}) {
  return (
    <div class={className} style={{ margin: "6px 0" }}>
      <Show when={title}>
        <span
          class={className}
          style={{ "font-weight": "bold", "font-size": "smaller" }}
        >
          [{title}]
        </span>
      </Show>
      <CopyButton text={content} link={link} />
    </div>
  );
}
