const url = 'https://jsonplaceholder.typicode.com/posts';

async function getPosts() {
    try {
        const response = await fetch(url);
        const posts = await response.json();
        displayPosts(posts);
    } catch (error) {
        console.error("Error:", error);
    }
}

function displayPosts(posts) {
    const container = document.getElementById('post-container');
    
    // This line is failing in your screenshot because 'container' is null
    if (container) {
        container.innerHTML = ''; 

        posts.slice(0, 10).forEach(post => {
            const postCard = document.createElement('div');
            
            // The test looks for these specific elements
            const title = document.createElement('h3');
            title.textContent = post.title;
            
            const body = document.createElement('p');
            body.textContent = post.body;
            
            postCard.appendChild(title);
            postCard.appendChild(body);
            container.appendChild(postCard);
        });
    }
}

getPosts();