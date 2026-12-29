import { type SectionProps } from "./Section/Section";
import { SectionHeading } from "./Section/SectionHeading";
import { Form, type FormProps } from "../components";
import { type PropsWithChildren } from "react";

export const SectionForm = <TFormValues,>({ header, headerSize = 2, headerActions, children, ...rest }: PropsWithChildren<SectionFormProps<TFormValues>>) => {

    const H: any = `h${headerSize}`;
    const headerNode = typeof header === "string" ? <H>{header}</H> : header;

    return (
        <Form className="section" {...rest}>
            <SectionHeading actions={headerActions}>{headerNode}</SectionHeading>
            {children}
        </Form>
    );
}

export interface SectionFormProps<TFormValues> extends FormProps<TFormValues>, Pick<SectionProps, "header" | "headerSize" | "headerActions"> {
}
