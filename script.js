

let search =  document.getElementById("search");
let input = document.getElementById("input");

function handleSubmit(){      

    let input = document.getElementById("input");
    let txt = input.value.trim();
    if(txt === ""){
        document.getElementById("errorMsg").textContent="kuchh likh le laude..";
        document.getElementById("errorMsg").style.opacity="1";
        return ; // yhi pr code ruk jayega aur aage execute nhi hoga..
    }
    else {  // agr input box mei koi value pdi ho to ye wala errorMsg gayab ho jaye...
        document.getElementById("errorMsg").style.opacity="0";
    }
    
    let key = "4cc7dee288c9445386e27a298fbc23cc";
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${txt}&appid=${key}&units=metric`)
        .then(res => {
            if (!res.ok){    // jb code range 200-299 se bahr k ho...
                document.getElementById("invalidCity").textContent="jaha chudega wo city daal";
                document.getElementById("invalidCity").style.opacity= "1";
                return ; // yhi pr code ruk jayega aur aage execute nhi hoga..
                
            }
            else {     // jb valid city fetch ho to invalidCity error msg gayb ho jaye..
                document.getElementById("invalidCity").style.opacity= "0";
            }
            return res.json()
        })  
        .then(data => {
            console.log("your data is:", data) // console mei data dikhega..
            // niche tbhi proceed hoga jb data fetch hoga.. 
            // data {name-varanasi , sys.country-IN , main.temp-32.62 , main.humdity-50 , wind.speed-4.8 , weather[0].main-Cloud}..
            document.getElementById("city").textContent=`${data.name}, ${data.sys.country}`;
            document.getElementById("temp").textContent=`${data.main.temp}°C`;
            document.getElementById("wind_speed").textContent=`${data.wind.speed}km/h`;
            document.getElementById("humidity_percent").textContent=`${data.main.humidity}`;

            let humi = document.querySelectorAll(".humidity"); // jitne bhi humidity nam k class honge sb select ho gye..
            humi.forEach( humidity => {     // sbka ek ek kr k opacity 1 kr rhe h taki wo dikhe jb data fetch ho jaye..
                humidity.style.opacity = "1";
            }) 
            const imgs =  document.querySelectorAll("img"); // same ..
            imgs.forEach( img => {        // same..
                img.style.opacity = "1";
            }) 


            // custom weather icons mapping..
            let condition = data.weather[0].main.toLowerCase(); // jo current weather h usko store kr rhe h lowercase mei like clouds, rain
            let icon = document.getElementById("weather_icon");
            // inserting our icons according to current weather ..
            if (condition.includes("cloud")){
                icon.src = "images/clouds.png";
            }
            else if (condition.includes("snow")){
                icon.src = "images/snowy.png";
            }
            else if (condition.includes("rain")){
                icon.src = "images/rainy.png";
            }
            else if (condition.includes("thunderstorm")){
                icon.src = "images/lightning-bolt.png";
            }
            else if (condition.includes("clear")){
                icon.src = "images/sky.png";
            }
            else {
                icon.src = "images/sun.png";
            }
            
        })

        .catch(error => {
            console.log("laude lg gye", error);
            
        })

}


            

search.addEventListener("click", handleSubmit); // search button click hone pr chlega...

input.addEventListener("keydown",(event)=>{ // Enter key press krne pr chlega...
    if (event.key==="Enter"){
        event.preventDefault(); // default process ko rokne k liye like page reloading...
        handleSubmit();
    }
})
