"use client";

import styles from "../../article.module.css";
import {useArticleEditor} from "@/features/providers/ArticleEditorProvider";
import {usePathname, useRouter} from "next/navigation";

export function SaveBtn() {
    const {submitArticle, setMessage} = useArticleEditor();
    const pathname = usePathname();
    const {replace} = useRouter();

    const handleSave = async () => {
        try {
            const id = await submitArticle();

            if(id) {
                if (pathname === "/article/new") {
                    replace(`/article/${id}`);
                }

                setMessage({
                    type: "success",
                    title: "Článok je uložený"
                });
            }
        } catch (e) {
            console.error("Failed to save article:", e);
        }
    };

    return (
        <button
            type="button"
            className={styles.actionBtn}
            onClick={handleSave}
        >
            Uložiť
        </button>
    );
}
