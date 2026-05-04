const signupForm = document.getElementById('signup');
const loginForm = document.getElementById('login');

if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const user = document.getElementById('new-username').value;
        const pass = document.getElementById('new-password').value;
        
        if (user && pass) {
            localStorage.setItem(user, pass);
            alert('Usuario registrado con éxito');
            window.location.href = 'login.html';
        } else {
            alert('Por favor completa todos los campos');
        }
    });
}

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;
        const storedPass = localStorage.getItem(user);
        
        if (storedPass === pass) {
            window.location.href = "inicio.html";
        } else {
            alert("Usuario o contraseña incorrectos");
        }
    });
}

const postForm = document.getElementById('postform');
const postContainer = document.getElementById('postcontainer');

function getSavedPosts() {
    let posts = JSON.parse(localStorage.getItem('posts') || '[]');
    // Migrar posts antiguos para incluir likes y comments
    posts = posts.map(post => ({
        ...post,
        likes: post.likes || 0,
        comments: post.comments || []
    }));
    return posts;
}

function savePosts(posts) {
    localStorage.setItem('posts', JSON.stringify(posts));
}

function renderPosts() {
    if (!postContainer) return;
    const posts = getSavedPosts();
    if (posts.length === 0) {
        postContainer.innerHTML = '<p class="empty-posts">Aún no hay publicaciones. Agrega la primera.</p>';
        return;
    }
    postContainer.innerHTML = posts.map((post, index) => `
        <div class="post" data-index="${index}">
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <div class="post-actions">
                <button class="like-btn" data-index="${index}">👍 ${post.likes || 0}</button>
                <button class="comment-toggle-btn" data-index="${index}">💬 Comentarios (${post.comments ? post.comments.length : 0})</button>
            </div>
            <div class="comments-section" id="comments-${index}" style="display: none;">
                <div class="comments-list">
                    ${post.comments ? post.comments.map(comment => `<div class="comment"><strong>${comment.author}:</strong> ${comment.text}</div>`).join('') : ''}
                </div>
                <form class="comment-form" data-index="${index}">
                    <input type="text" placeholder="Tu nombre" required>
                    <input type="text" placeholder="Comentario" required>
                    <button type="submit">Comentar</button>
                </form>
            </div>
        </div>
    `).join('');

    // Agregar event listeners para likes
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = this.dataset.index;
            const posts = getSavedPosts();
            posts[index].likes = (posts[index].likes || 0) + 1;
            savePosts(posts);
            renderPosts();
        });
    });

    // Agregar event listeners para mostrar/ocultar comentarios
    document.querySelectorAll('.comment-toggle-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = this.dataset.index;
            const commentsSection = document.getElementById(`comments-${index}`);
            commentsSection.style.display = commentsSection.style.display === 'none' ? 'block' : 'none';
        });
    });

    // Agregar event listeners para formularios de comentarios
    document.querySelectorAll('.comment-form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const index = this.dataset.index;
            const inputs = this.querySelectorAll('input');
            const author = inputs[0].value.trim();
            const text = inputs[1].value.trim();

            if (!author || !text) return;

            const posts = getSavedPosts();
            if (!posts[index].comments) posts[index].comments = [];
            posts[index].comments.push({ author, text });
            savePosts(posts);
            renderPosts();
        });
    });
}

if (postForm) {
    renderPosts();
    postForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const title = document.getElementById('posttitle').value.trim();
        const content = document.getElementById('postcontent').value.trim();

        if (!title || !content) {
            alert('Completa el título y el contenido.');
            return;
        }

        const posts = getSavedPosts();
        posts.unshift({ title, content, date: new Date().toISOString(), likes: 0, comments: [] });
        savePosts(posts);
        renderPosts();
        postForm.reset();
    });
}