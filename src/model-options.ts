import { DEFAULT_STROKE, EDGE_TYPE_TARGET_ARROW, PROPERTY_COLOR, PROPERTY_LABEL, PROPERTY_LINE_STYLE } from "./constants";
import { Node, Group, isAncestor } from "@visuallyjs/browser-ui";

const modelOptions = {
    selectionMode: "isolated",
    beforeStartConnect: (node: Node | Group, edgeType: string) => ({
        [PROPERTY_LABEL]: "",
        [PROPERTY_COLOR]: DEFAULT_STROKE,
        [PROPERTY_LINE_STYLE]: EDGE_TYPE_TARGET_ARROW
    }),
    beforeConnect: (s: Node | Group, t: Node | Group) =>
        s.id !== t.id && !isAncestor(s, t as any) && !isAncestor(t, s as any)
};

export default modelOptions;
