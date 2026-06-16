import Posts from "../models/posts.js";

export function sendPosts(req, res) {
    res.send(Posts);
}

