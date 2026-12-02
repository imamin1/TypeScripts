import { getPostService } from "./service.js";
const getdata = async () => {
    try {
        const res = await getPostService();
        if (!res.ok) {
            throw new Error("Request failed");
        }
        const posts = await res.json();
        const root = document.getElementById("root");
        if (root) {
            root.innerHTML = posts[0].title;
        }
    }
    catch (error) {
        console.error(error);
    }
};
setTimeout(getdata, 3000);
//# sourceMappingURL=index.js.map