console.log("HELLO WORLD");

let songindex = 0;
let audioelement = new Audio();
let masterplay = document.getElementById('masterplay');
let progressbar = document.getElementById('progressbar');
let songitems = Array.from(document.getElementsByClassName('songitems'));
let songgif = document.querySelector('.songinfo img');
let songtitle = document.querySelector('.songinfo span');
let songicons = Array.from(document.getElementsByClassName('songplay'));

let songs = [
{Songname:"Tum",filepath:"Tum.mp3",coverpath:"song1.jpg"},
{Songname:"Hum",filepath:"hum.mp3",coverpath:"song2.jpg"},
{Songname:"Nindiya Re",filepath:"Nindiya Re.mp3",coverpath:"song3.jpg"},
{Songname:"Aadat",filepath:"aadat.mp3",coverpath:"song4.jpg"},
{Songname:"Woh Lamhe Woh Baatein",filepath:"Woh Lamhe Woh Baatein.mp3",coverpath:"song5.jpg"},
{Songname:"Deewaniyat",filepath:"Deewaniyat.mp3",coverpath:"song6.jpg"}
];

songitems.forEach((element,i)=>{
element.querySelector("img").src=songs[i].coverpath;
element.querySelector(".songname").innerText=songs[i].Songname;

let temp=new Audio(songs[i].filepath);
temp.addEventListener("loadedmetadata",()=>{
let minutes=Math.floor(temp.duration/60);
let seconds=Math.floor(temp.duration%60);
if(seconds<10){seconds="0"+seconds;}
element.querySelector(".duration").innerText=minutes+":"+seconds;
});
});

const makeAllPlays=()=>{
songicons.forEach((element)=>{
element.classList.remove('fa-pause');
element.classList.add('fa-play');
});
};

const playSong=(index)=>{
songindex=index;
audioelement.src=songs[songindex].filepath;
audioelement.currentTime=0;
audioelement.play();
songtitle.innerText=songs[songindex].Songname;
songgif.style.opacity=1;
makeAllPlays();
songicons[songindex].classList.remove('fa-play');
songicons[songindex].classList.add('fa-pause');
masterplay.classList.remove('fa-play');
masterplay.classList.add('fa-pause');
};

masterplay.addEventListener('click',()=>{
if(audioelement.paused){
audioelement.play();
songgif.style.opacity=1;
masterplay.classList.remove('fa-play');
masterplay.classList.add('fa-pause');
songicons[songindex].classList.remove('fa-play');
songicons[songindex].classList.add('fa-pause');
}
else{
audioelement.pause();
songgif.style.opacity=0;
masterplay.classList.remove('fa-pause');
masterplay.classList.add('fa-play');
songicons[songindex].classList.remove('fa-pause');
songicons[songindex].classList.add('fa-play');
}
});

songicons.forEach((element,i)=>{
element.addEventListener('click',(e)=>{
if(songindex===i && !audioelement.paused){
audioelement.pause();
songgif.style.opacity=0;
element.classList.remove('fa-pause');
element.classList.add('fa-play');
masterplay.classList.remove('fa-pause');
masterplay.classList.add('fa-play');
}
else{
playSong(i);
}
e.stopPropagation();
});
});

document.querySelector('.fa-forward').addEventListener('click',()=>{
if(songindex>=songs.length-1){songindex=0;}
else{songindex++;}
playSong(songindex);
});

document.querySelector('.fa-backward').addEventListener('click',()=>{
if(songindex<=0){songindex=songs.length-1;}
else{songindex--;}
playSong(songindex);
});

audioelement.addEventListener('timeupdate',()=>{
if(audioelement.duration){
let progress=parseInt((audioelement.currentTime/audioelement.duration)*100);
progressbar.value=progress;
}
});

progressbar.addEventListener('change',()=>{
audioelement.currentTime=(progressbar.value*audioelement.duration)/100;
});

audioelement.addEventListener('ended',()=>{
if(songindex>=songs.length-1){songindex=0;}
else{songindex++;}
playSong(songindex);
});