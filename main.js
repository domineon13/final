
console.log("it works!");

$(".color-btn").click(
    function() {

        var color = $(this).css("background-color");

        $("body").css("background-color", color);

    }
);