function startRoom() {
    let name = document.getElementById("name");
    name.value = name.value.trim();

    if (name.value === "") {
        return false;
    }
    document.getElementById("start").value = Date.now();
    return true;
}
