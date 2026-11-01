import { DEFAULT_STROKE, EDGE_TYPE_TARGET_ARROW, PROPERTY_COLOR, PROPERTY_LABEL, PROPERTY_LINE_STYLE } from "./constants";
import { type Vertex, isAncestor } from "@visuallyjs/browser-ui";

const modelOptions = {
    selectionMode: "isolated" as const,
    beforeStartConnect: (_node: Vertex, _edgeType: string) => ({
        [PROPERTY_LABEL]: "",
        [PROPERTY_COLOR]: DEFAULT_STROKE,
        [PROPERTY_LINE_STYLE]: EDGE_TYPE_TARGET_ARROW
    }),
    beforeConnect: (s: Vertex, t: Vertex) =>
        s.id !== t.id && !isAncestor(s, t as any) && !isAncestor(t, s as any)
};

export default modelOptions;
