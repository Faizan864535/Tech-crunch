const scrollContainer = document.querySelector('.trending-topics')
    for(const item of scrollContainer){
        item.addEventListener('wheel',(evt) =>{
            evt.preventDefault();
            item.scrollLeft += evt.deltaY
        })
    }
