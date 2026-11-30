"use client";

import styles from "../../article.module.css";
import {useArticleEditor} from "@/features/providers/ArticleEditorProvider";
import Modal from "@/features/modal/modal";
import {useState} from "react";
import {usePathname, useRouter} from "next/navigation";

export default function PublishToggle() {
    const {article, submitArticle, unpublishArticle, setMessage} = useArticleEditor();
    const [openModal, setOpenModal] = useState<boolean>(false);
    const pathname = usePathname();
    const {replace} = useRouter();

    const openModalHandler = () => setOpenModal(true);
    const closeModalHandler = () => setOpenModal(false);

    const handlePublish = async () => {
        const id = await submitArticle(true);

        if (id) {
            if (pathname === "/article/new") {
                replace(`/article/${id}`);
            }

            setMessage({
                type: "success",
                title: "Článok je publikovaný"
            });
        }
        closeModalHandler();
    };

    const handleUnpublish = async () => {
        const success = await unpublishArticle();

        if (success) {
            setMessage({
                type: "success",
                title: "Článok je skrytý"
            });
        }
        closeModalHandler();
    };

    return (
        <div>
            {article.published ? (
                <div>
                    <button className={styles.actionBtn}
                            onClick={openModalHandler}>
                        Skryť
                    </button>
                    <Modal onClose={closeModalHandler} open={openModal} buttons={
                        <>
                            <button onClick={handleUnpublish}>
                                Áno
                            </button>
                            <button onClick={closeModalHandler}>
                                Nie
                            </button>
                        </>
                    }>
                        <h2>Skrýt tento článok?</h2>
                    </Modal>
                </div>
            ) : (
                <div>
                    <button className={styles.actionBtn}
                            onClick={openModalHandler}>
                        Publikovať →
                    </button>
                    <Modal onClose={handleUnpublish} open={openModal} buttons={
                        <>
                            <button onClick={handlePublish}>
                                Áno
                            </button>
                            <button onClick={closeModalHandler}>
                                Nie
                            </button>
                        </>
                    }>
                        <h3>Publikovať tento článok?</h3>
                    </Modal>
                </div>
            )}
        </div>
    );
}
