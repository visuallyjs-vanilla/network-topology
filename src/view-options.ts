import { DEFAULT, AnchorLocations, type ViewSpec, type BrowserElement } from "@visuallyjs/browser-ui";

const viewOptions: ViewSpec<BrowserElement> = {
    groups: {
        [DEFAULT]: {
            elastic: true,
            padding: 20,
            events: { "tap": (p: any) => p.model.setSelection(p.obj) }
        }
    },
    nodes: {
        [DEFAULT]: {
            events: { "tap": (p: any) => p.model.setSelection(p.obj) }
        }
    },
    edges: {
        [DEFAULT]: {
            label: "{{label}}",
            deleteButton: "hover",
            outlineWidth: 10,
            anchor: AnchorLocations.Continuous,
            events: { "tap": (p: any) => p.model.setSelection(p.obj) }
        }
    }
};

export default viewOptions;
