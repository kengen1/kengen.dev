import Image from "next/image";
import React, { useContext } from "react";
import { useIsomorphicLayoutEffect, useRect } from "@/hooks/window";
import { AnimatedContext, HORIZONTAL_PADDING } from "./AnimatedTabGroup";
import styles from "./AnimatedTabs.module.scss";

interface Props {
    index: number;
    children: React.ReactNode;
    popupImage?: {
        src: string;
        alt: string;
    };
    style?: React.CSSProperties;
}

const AnimatedTab: React.FC<Props> = ({
    index,
    style,
    popupImage,
    children,
}) => {
    const animatedContext = useContext(AnimatedContext);
    const selectedIndex = animatedContext?.selectedIndex ?? 0;
    const isSelected = selectedIndex === index;

    // measure the size of our element, only listen to rect if active
    const ref = React.useRef<HTMLButtonElement>(null);
    const rect = useRect(ref, { observe: isSelected });

    // callup to set styles whenever we're active
    useIsomorphicLayoutEffect(() => {
        if (isSelected) {
            animatedContext?.setActiveRect(rect);
        }
    }, [isSelected, rect, animatedContext?.setActiveRect]);

    return (
        <>
            {popupImage && (
                <div
                    className={`${styles.companyLogo} ${
                        !isSelected && styles.hidden
                    }`}
                    style={{
                        position: "absolute",
                        height: rect?.height ?? 0,
                        width: 100,
                        left: -120,
                        top: rect ? rect.height * index : 0,
                    }}
                >
                    <Image
                        src={popupImage.src}
                        alt={popupImage.alt}
                        fill
                        style={{ objectFit: "contain" }}
                    />
                </div>
            )}
            <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => animatedContext?.setSelectedIndex(index)}
                ref={ref}
                className={`${styles.tab} ${isSelected && styles.currentTab}`}
                style={{
                    ...style,
                    border: "none",
                }}
            >
                {children}
            </button>
        </>
    );
};

export default AnimatedTab;