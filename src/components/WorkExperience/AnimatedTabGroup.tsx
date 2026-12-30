import React, { Dispatch, SetStateAction } from "react";
import { useBreakpointTrigger, useRect } from "@/hooks/window";
import styles from "./AnimatedTabs.module.scss";

export const HORIZONTAL_PADDING = 8;
export const AnimatedContext =
    React.createContext<{
        setActiveRect: Dispatch<SetStateAction<any>>;
        selectedIndex: number;
        setSelectedIndex: Dispatch<SetStateAction<number>>;
    } | null>(null);

interface Props {
    children: React.ReactNode;
    defaultIndex?: number;
    style?: React.CSSProperties;
}

const AnimatedTabGroup: React.FC<Props> = ({
    children,
    defaultIndex = 0,
    style,
}) => {
    const [activeRect, setActiveRect] = React.useState<any>(null);
    const [selectedIndex, setSelectedIndex] = React.useState(defaultIndex);
    const isScreenLg = !useBreakpointTrigger(992);
    const ref = React.useRef<HTMLDivElement>(null);
    const rect = useRect(ref);

    const horizontalLeftOffset =
        (activeRect && activeRect.left) -
        ((rect !== null && typeof rect !== "undefined" && rect.left) || 0);
    const horizontalTopOffset =
        (activeRect && activeRect.bottom) - ((rect && rect.top) || 0);
    const verticalTopOffset =
        (activeRect && activeRect.bottom) -
        ((rect && rect.top) || 0) -
        (activeRect && activeRect.height);

    return (
        <AnimatedContext.Provider
            value={{ setActiveRect, selectedIndex, setSelectedIndex }}
        >
            <div
                ref={ref}
                style={{ ...style, position: "relative" }}
                className={styles.animatedTabGroup}
            >
                {/* Current tab highlighter. */}
                <div
                    className={styles.currentTabHighlighter}
                    style={{
                        left: !isScreenLg ? horizontalLeftOffset : 0,
                        top: !isScreenLg
                            ? horizontalTopOffset
                            : verticalTopOffset,
                        width: !isScreenLg ? activeRect && activeRect.width : 3,
                        height: isScreenLg
                            ? activeRect && activeRect.height
                            : 3,
                    }}
                />
                {children}
            </div>
        </AnimatedContext.Provider>
    );
};

export default AnimatedTabGroup;
