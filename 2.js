function amir(){
    const inp = document.querySelector('.txt').value;
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(inp)}`;
    const image = document.querySelector('.fhoto')
    image.src = url;
}