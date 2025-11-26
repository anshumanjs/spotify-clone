

console.log("welcome to Spotify Console");
let currentsong= new Audio();
async function getSongs() {
    let a = await fetch("http://127.0.0.1:3000/songs/");
    let response = await a.text();
    console.log(response);
    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");
    console.log(as);
    let songs = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {

            songs.push(element.href.split("/songs/")[1])
        }

    }
    return songs
}
const playMusic= ((track)=>{
    // let audio= new Audio("/songs/" + track);
    currentsong.src =("/songs/" + track);
    currentsong.play();
     play.src= "pause.svg"
     document.querySelector("songinfo").innerHTML= track;
     document.querySelector("duration").innerHTML="00:00 | 03:20"

})

async function main() {

    //list of all songs
    let songs = await getSongs();
    console.log(songs)

    let songUl = document.querySelector(".songsList").getElementsByTagName("ul")[0];
    for (const song of songs) {
        songUl.innerHTML = songUl.innerHTML + `<li>
                            <div class="songCard flex">
                                <img class="invert" src="music.svg" alt="music">
                                <div class="info">
                                    <div class="songName"> ${song.replaceAll("%20", " ")}</div>
                                    <div class="artist">Anuv jain | Anshuman</div>
                                </div>
                                <div class="playNow">Play now
                                    <img class="invert" src="playbutton.svg" alt="play">
                                </div>
                            </div>
                        </li>`;
    }
    Array.from(document.querySelector(".songsList").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            console.log(e.querySelector(".info").firstElementChild.innerHTML)
            playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
        })
    })
  
play.addEventListener("click", ()=>{
    if(currentsong.paused){
        currentsong.play();
        play.src= "pause.svg"
    }
    else{
        currentsong.pause();
        play.src= "play.svg"
    }
})

}



main()