import React from 'react';

import './Posts.css';

import { Heart } from "lucide-react";

function Posts({ title, posts = [], loading, favoriteIds = [], onToggleFavorite }) {

    return (
        <div className="postParentDiv">
            <div className="moreView">

                <div className="heading">
                    <span>{title}</span>
                    <span>View more</span>
                </div>

                {loading ? (
                    <p>Loading listings...</p>
                ) : (
                    <div className="cards">

                        {posts.map((post) => (
                            <div className="card" key={post.id}>

                                <div
                                    className="favorite"
                                    onClick={() => onToggleFavorite?.(post.id)}
                                >
                                    <Heart
                                        fill={favoriteIds.includes(post.id) ? "red" : "none"}
                                        color={favoriteIds.includes(post.id) ? "red" : "black"}
                                    />
                                </div>

                                <div className="image">
                                    <img
                                        src={post.image_url}
                                        alt={post.title}
                                    />
                                </div>

                                <div className="content">
                                    <p className="rate">
                                        € {Number(post.price).toLocaleString("de-DE")}
                                    </p>

                                    <span className="kilometer">
                                        {post.category?.name}
                                    </span>

                                    <p className="name">{post.title}</p>
                                </div>

                                <div className="date">
                                    <span>
                                        {new Date(post.created_at).toLocaleDateString("en-GB")}
                                    </span>
                                </div>

                            </div>
                        ))}

                    </div>
                )}

            </div>
        </div>
    );
}


export default Posts;