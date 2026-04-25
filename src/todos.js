function ToDo(){
    const form = document.querySelector(".taskForm");

    document.getElementById("addTask").addEventListener("click", function() {
      form.reset();
      form.style.display = "grid"; 
      document.getElementById("overlay").style.display = "block";
    });
    document.getElementById("cancelTask").addEventListener("click", function() {
      form.style.display = "none";
      document.getElementById("overlay").style.display = "none";
    });
};
export default ToDo;
