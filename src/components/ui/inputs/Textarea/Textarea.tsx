import styles from "./Textarea.module.scss";

type TextareaProps = React.ComponentPropsWithoutRef<"textarea"> & {
  name: string;
  label: string;
};

export function Textarea({
  label,
  name,
  id,
  required,
  className,
  ...props
}: TextareaProps) {
  return (
    <div>
      <label className={styles.label} htmlFor={id ?? name}>
        <span className={styles.required}>{required ? "*" : ""}</span>&nbsp;
        {label}
      </label>
      <textarea
        {...props}
        id={id ?? name}
        name={name}
        required={required}
        className={`${styles.textarea} ${className ?? ""}`}
      />
    </div>
  );
}
