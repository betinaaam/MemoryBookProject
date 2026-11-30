const commentForm = document.getElementById("comments-form");
const usernameInputField = document.getElementById("username");
const commentsInputField = document.getElementById("comment");
const commentsList = document.getElementById("comments-list");

let commentsInputted = [];
const savedComments = localStorage.getItem("comments");

if (savedComments != null) {
  comments = JSON.parse(savedComments);
}

function displayComment(username, comment) {
  const newComment = document.createElement("article");
  newComment.classList.add("comment-item");

  const author = document.createElement("h4");
  author.textContent = username;

  const userComment = document.createElement("p");
  userComment.textContent = comment;

  newComment.appendChild(author);
  newComment.appendChild(userComment);
  commentsList.appendChild(newComment);
}

commentForm.addEventListener("submit", function (event) {
  const username = usernameInputField.value.trim();
  const comment = commentsInputField.value.trim();

  event.preventDefault();
  console.log("Form submitted");

  if (username === "" || comment === "") {
    alert("Моля, въведете всички полета!");
    return;
  }

  const commentData = {
    username: username,
    comment: comment,
  };

  commentsInputted.push(commentData);

  localStorage.setItem("comments", JSON.stringify(commentsInputted));

  displayComment(username, comment);

  commentForm.reset();
});
