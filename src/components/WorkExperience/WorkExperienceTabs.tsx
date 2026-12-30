import { WorkExperience } from "../../../content/portfolio";
import React from "react";
import TechnologyChipGroup from "../ChipGroup/TechnologyChipGroup";
import SubtleDivider from "../Divider/SubtleDivider";
import AnimatedTab from "./AnimatedTab";
import AnimatedTabGroup, { AnimatedContext } from "./AnimatedTabGroup";
import styles from "./AnimatedTabs.module.scss";

interface Props {
    workExperiences: WorkExperience[];
}

const TabList: React.FC<{
    className?: string;
    children: React.ReactNode;
}> = ({ className, children }) => (
    <div role="tablist" className={className}>
        {children}
    </div>
);

const TabPanels: React.FC<{
    className?: string;
    children: React.ReactNode;
}> = ({ className, children }) => <div className={className}>{children}</div>;

const TabPanel: React.FC<{ index: number; children: React.ReactNode }> = ({
    index,
    children,
}) => {
    const context = React.useContext(AnimatedContext);
    if ((context?.selectedIndex ?? 0) !== index) return null;
    return <div role="tabpanel">{children}</div>;
};

const WorkExperienceTabs: React.FC<Props> = ({ workExperiences }) => {
    return (
        <>
            <AnimatedTabGroup defaultIndex={0}>
                <TabList className={styles.tabList}>
                    {workExperiences &&
                        workExperiences.map((work, i) => (
                            <AnimatedTab
                                index={i}
                                key={work.company + work.jobTitle}
                                popupImage={{
                                    src: `/icons/companies/${work.company.toLowerCase()}.png`,
                                    alt: `${work.company} logo`,
                                }}
                            >
                                {work.company} ({work.employmentType})
                            </AnimatedTab>
                        ))}
                </TabList>

                <TabPanels className={styles.tabPanels}>
                    {workExperiences &&
                        workExperiences.map((work, i) => (
                            <TabPanel index={i} key={work.company + work.jobTitle}>
                                <h2 className={styles.jobTitle}>
                                    {work.jobTitle}
                                </h2>
                                <p className={styles.team}>{work.team}</p>
                                <p className={styles.employmentPeriod}>
                                    {work.from} &ndash; {work.to}
                                </p>
                                <work.Description />
                                <SubtleDivider />
                                <TechnologyChipGroup
                                    technologies={work.technologies}
                                />
                            </TabPanel>
                        ))}
                </TabPanels>
            </AnimatedTabGroup>
        </>
    );
};

export default WorkExperienceTabs;