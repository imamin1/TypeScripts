import { getOnePostService } from "./service"
import type { postListItemType } from "./type";



const getdata = async () => {
    try {
        const res = await getOnePostService(1);

        if (!res.ok) {
            throw new Error("Request failed");
        }

        const posts : postListItemType = await res.json();

        const root = document.getElementById("root");

        if (root) {
            root.innerHTML = posts.title;
        }

    } catch (error) {
        console.error(error);
    }
};

setTimeout(getdata, 3000);
