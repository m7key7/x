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
        const imageInput = document.getElementById('postimage');
        const imagePreview = document.getElementById('image-preview');
        let currentImage = "";

        if (imageInput) {
            imageInput.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) {
                    currentImage = "";
                    if (imagePreview) {
                        imagePreview.src = "";
                        imagePreview.style.display = 'none';
                    }
                    return;
                }

                const reader = new FileReader();
                reader.onload = (event) => {
                    currentImage = event.target.result;
                    if (imagePreview) {
                        imagePreview.src = currentImage;
                        imagePreview.style.display = 'block';
                    }
                };
                reader.readAsDataURL(file);
            });
        }

        if (postForm) {
            postForm.addEventListener('submit', function(e) {
                e.preventDefault();
                crearPost();
            });
            mostrarPosts();
        }

        function crearPost() {
            const title = document.getElementById('posttitle').value;
            const content = document.getElementById('postcontent').value;

            if (!title || !content) return alert("Llena los campos");

            const posts = JSON.parse(localStorage.getItem('misPosts')) || [];
            
            const nuevoPost = {
                id: Date.now(), // ID único para los likes
                title,
                content,
                image: currentImage,
                likes: 0,
                liked: false
            };

            posts.unshift(nuevoPost);
            localStorage.setItem('misPosts', JSON.stringify(posts));
            
            // Limpiar
            document.getElementById('posttitle').value = "";
            document.getElementById('postcontent').value = "";
            document.getElementById('postimage').value = "";
            document.getElementById('image-preview').src = "";
            document.getElementById('image-preview').style.display = 'none';
            currentImage = "";

            mostrarPosts();
        }

        function mostrarPosts() {
            postContainer.innerHTML = "";
            const posts = JSON.parse(localStorage.getItem('misPosts')) || [];

            posts.forEach(post => {
                const card = document.createElement('div');
                card.className = 'post-card';
                card.innerHTML = `
                    <h2>${post.title}</h2>
                    <hr class="divider">
                    ${post.image ? `<img src="${post.image}" width="750" height="auto">` : ''}
                    <hr class="divider">
                    <p>${post.content}</p>
                    <button class="like-btn ${post.liked ? 'liked' : ''}" onclick="darLike(${post.id})">
                        ❤️ ${post.likes}
                    </button>
                `;
                postContainer.appendChild(card);
            });
        }

        function darLike(id) {
            let posts = JSON.parse(localStorage.getItem('misPosts'));
            
            posts = posts.map(post => {
                if (post.id === id) {
                    post.liked = !post.liked;
                    post.likes = post.liked ? post.likes + 1 : post.likes - 1;
                }
                return post;
            });

            localStorage.setItem('misPosts', JSON.stringify(posts));
            mostrarPosts();
        }

        