let search=document.getElementById("Search-box");
let listItems=document.querySelectorAll("#namelist li");
search.addEventListener("input",function()
{
    let filter = search.value.toLowerCase();
    listItems.forEach(function(item)
{
    let text=item.textContent.toLowerCase();
    if(text.includes(filter))
    {
        item.classList.remove("hide");
    }
    else{
        item.classList.add("hide")
    }
});
});
