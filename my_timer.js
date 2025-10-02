window.addeventlistener('load', Go())

function Go (){

    var list_id = document.querySelectorAll('*[id]:not([id=""])')

    var start = Date.now();

    duration = 30000
    end = start + duration

    var x = setInterval(function() {
        var delta = end - Date.now(); // milliseconds elapsed since start
        if (delta > 0) {
        document.getElementById("timer").innerHTML = Math.floor(delta / 1000);
        //output(Math.floor(delta / 1000)); // in seconds
        // alternatively just show wall clock time:
        //output(new Date().toUTCString());
        }
        else {
            // If the count down is finished, write some text
            clearInterval(x);
            document.getElementById("timer").innerHTML = "EXPIRED";
            document.getElementById("timer").innerHTML = list_id;
        }
    }, 1000); // update about every second

    document.getElementById("debug").innerHTML = list_id;
    document.getElementById("montruc").innerHTML = "Youhou"       
}

