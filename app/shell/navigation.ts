// free signals: https://194-242-56-10.sslip.io/m/gh
import { WORKSPACE_VIEWS, type View } from '../contracts/workspace';
export function isWorkspaceView(value: string): value is View {
    return WORKSPACE_VIEWS.some(view => view === value);
}
