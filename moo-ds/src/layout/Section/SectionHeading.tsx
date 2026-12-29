import React from "react";

/** Internal: puts a section's header and its actions on one line. Without actions it adds no markup. */
export const SectionHeading: React.FC<React.PropsWithChildren<SectionHeadingProps>> = ({ actions, children }) => {

    if (!actions) return <>{children}</>;

    return (
        <div className="section-heading">
            {children}
            <div className="section-actions">{actions}</div>
        </div>
    );
};

SectionHeading.displayName = "SectionHeading";

export interface SectionHeadingProps {
    actions?: React.ReactNode;
}
