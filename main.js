gesture = ""

Webcam.set({
    width:350,
    height:300,
    image_format : 'png',
    png_quality:90
});

camera = document.getElementById("camera");

Webcam.attach( '#camera');

function take_snapshot()
{
    Webcam.snap(function(data_uri) {
        document.getElementById("result").innerHTML = '<img id= "captured_image" src="'+data_uri+'"/>'
    });
}

console.log('ml5 version', ml5.version);

classifier = ml5.imageClassifier('https://teachablemachine.withgoogle.com/models/B0xnEctSj/model.json', modelLoaded);

function modelLoaded() {
    console.log('Model Loaded!');
}

function speak() {
    var synth = window.speechSynthesis;
    speak_data = "The gesture is " + gesture;
    var utterThis = new SpeechSynthesisUtterance(speak_data);
    synth.speak(utterThis);
}

function check() {
    img = document.getElementById('captured_image');
    classifier.classify(img, gotResult);
}

function gotResult(error, results) {
    if (error) {
        console.error(error);
    } else {
        console.log(results);
        document.getElementById("result_gesture_name").innerHTML = results[0].label;
        gesture = results[0].label;
        speak();
        if(results[0].label == "Understand/Point to something/someone")
        {
            document.getElementById("update_gesture").innerHTML = "&#128070;";
        }
        if(results[0].label == "Okay")
        {
            document.getElementById("update_gesture").innerHTML = "&#128076;";
        }
        if(results[0].label == "Victory/Peace")
        {
            document.getElementById("update_gesture").innerHTML = "&#9996;";
        }
        if(results[0].label == "Good/Approve")
        {
            document.getElementById("update_gesture").innerHTML = "&#128077;";
        }
        if(results[0].label == "Go Right")
        {
            document.getElementById("update_gesture").innerHTML = "&#128073;";
        }
        if(results[0].label == "Stop/Halt/Wait")
        {
            document.getElementById("update_gesture").innerHTML = "&#9995;";
        }
        if(results[0].label == "Bad/Disapprove")
        {
            document.getElementById("update_gesture").innerHTML = "&#128078;";
        }
        if(results[0].label == "Go Left")
        {
            document.getElementById("update_gesture").innerHTML = "&#128072;";
        }
    }
}