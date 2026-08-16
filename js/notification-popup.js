/* =========================================================
   MAISON ORDER NOTIFICATION
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const notification =
        document.getElementById("maisonOrderNotification");

    const closeButton =
        document.getElementById("maisonNotificationClose");

    const actionButton =
        document.getElementById("maisonNotificationAction");


    if (!notification || !closeButton || !actionButton) {
        return;
    }


    const STORAGE_KEY =
        "maisonWhatsAppNotificationClicked";


    let repeatTimer = null;


    /* =========================
       SHOW NOTIFICATION
       ========================= */

    function showNotification() {

        if (
            sessionStorage.getItem(STORAGE_KEY) === "true"
        ) {
            return;
        }

        notification.classList.add("is-visible");

        notification.setAttribute(
            "aria-hidden",
            "false"
        );
    }


    /* =========================
       HIDE + SHOW AGAIN
       AFTER 1 MINUTE
       ========================= */

    function hideNotification() {

        notification.classList.remove(
            "is-visible"
        );

        notification.setAttribute(
            "aria-hidden",
            "true"
        );


        clearTimeout(repeatTimer);


        repeatTimer = setTimeout(() => {

            showNotification();

        }, 60000); // 60 seconds
    }


    /* =========================
       CLOSE BUTTON
       ========================= */

    closeButton.addEventListener(
        "click",
        () => {

            hideNotification();

        }
    );


    /* =========================
       WHATSAPP BUTTON
       ========================= */

    actionButton.addEventListener(
        "click",
        () => {

            /*
             * User clicked WhatsApp.
             * Stop notification for this session.
             */

            sessionStorage.setItem(
                STORAGE_KEY,
                "true"
            );


            clearTimeout(repeatTimer);


            notification.classList.remove(
                "is-visible"
            );

            notification.setAttribute(
                "aria-hidden",
                "true"
            );

        }
    );


    /* =========================
       FIRST POPUP
       AFTER 4 SECONDS
       ========================= */

    if (
        sessionStorage.getItem(STORAGE_KEY) !== "true"
    ) {

        setTimeout(() => {

            showNotification();

        }, 4000);

    }

});