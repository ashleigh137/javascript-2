function add()
{
    var a=Number(document.getElementById("n1"). value);
    var b=Number(document.getElementById("n2"). value);
    document.getElementById("result").innerHTML=(a+b);
}
function sub()
{
    var a=Number(document.getElementById("n1"). value);
    var b=Number(document.getElementById("n2"). value);
    document.getElementById("result").innerHTML=(a-b);
}
function mul()
{
    var a=Number(document.getElementById("n1"). value);
    var b=Number(document.getElementById("n2"). value);
    document.getElementById("result").innerHTML=(a*b);
}
function div()
{
    var a=Number(document.getElementById("n1"). value);
    var b=Number(document.getElementById("n2"). value);
    document.getElementById("result").innerHTML=(a/b);
}

function add(x,y)
{
    if(y==undefined)
    {
        y=100
    }
    document.getElementById("demo1").innerHTML=(x+y);
}

function check()
{
    var a=5
    document.getElementById("demo2").innerHTML=(a);
}
document.getElementById("demo3").innerHTML=(a);