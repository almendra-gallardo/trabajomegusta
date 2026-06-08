
let postLikes = [
    { id: 1, count: 0 },
    { id: 2, count: 0 },
    { id: 3, count: 0 }
];


function increaseLikes(postId) {

    let post = postLikes.find(p => p.id === postId);
    
    if (post) {

        post.count++;
        
        let likesSpan = document.querySelector(`#post-${postId} .likes-counter`);
        
        
        likesSpan.innerText = `${post.count} like(s)`;
    }
}