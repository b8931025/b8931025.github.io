let diceSize;
let diceSide;
let dotSizeBig;
let dotSizeMini;
let canvas;
let ctx;
let diceSet, diceSetGroup;
//是否顯示格線
let showGrid = false;
//是否正在滾動
let isRolling = false;

//取得1~6的數字
function getDiceDigit() {
    var array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return Math.round(array[0] % 6) + 1;
}

//畫格線
function drawGrid(xSize, ww, wh) {
    ctx.strokeStyle = "black";
    ctx.lineWidth = 1;
    //垂直
    for (i = 0; i < ww; i += xSize) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, wh);
        ctx.stroke();
        ctx.closePath();
    }

    //水平
    for (i = 0; i < wh; i += xSize) {
        ctx.beginPath();
        ctx.moveTo(0, xSize + i);
        ctx.lineTo(ww, xSize + i);
        ctx.stroke();
        ctx.closePath();
    }
}

//畫圓邊方形
function drawORect(rectObj) {
    let xBgn = rectObj.xBgn; //起始點x
    let yBgn = rectObj.yBgn; //起始點y
    let h = rectObj.h; //水平長度
    let v = rectObj.v; //垂直長度
    let r = rectObj.radius; //圓邊半徑
    let color = rectObj.color; //色彩

    ctx.beginPath();
    ctx.moveTo(xBgn, yBgn + r);//1
    ctx.arc(xBgn + r, yBgn + r, r, Math.PI, Math.PI * 1.5);//2 畫圓邊
    ctx.lineTo(xBgn + h - r, yBgn);//3

    ctx.arc(xBgn + h - r, yBgn + r, r, Math.PI * 1.5, Math.PI * 0);//4 畫圓邊
    ctx.lineTo(xBgn + h, yBgn + v - r);//5

    ctx.arc(xBgn + h - r, yBgn + v - r, r, Math.PI * 0, Math.PI * 0.5);//6 畫圓邊
    ctx.lineTo(xBgn + r, yBgn + v);//7

    ctx.arc(xBgn + r, yBgn + v - r, r, Math.PI * 0.5, Math.PI * 1);//8 畫圓邊
    ctx.lineTo(xBgn, yBgn + r);//9

    ctx.closePath();
    ctx.fillStyle = color;
    ctx.strokeStyle = "black";
    ctx.stroke();
    ctx.fill();
}

//畫點
function drawDot(dotObj) {
    let color = dotObj.color;
    let radius = dotObj.radius;
    let xBgn = dotObj.xBgn;
    let yBgn = dotObj.yBgn;

    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.lineWidth = 1;
    ctx.arc(xBgn, yBgn, radius, 0, Math.PI * 4);
    ctx.fill()
    ctx.closePath();
}

//畫骰子
function drawDice(diceObj) {
    let squ = { xBgn: diceObj.x, yBgn: diceObj.y, h: 0, v: 0, color: "white", radius: 0 };
    let dot = { radius: 0, xBgn: (squ.h / 2), yBgn: (squ.h / 2), color: "black" };

    //draw dice body
    squ.h = squ.v = diceSize;
    squ.radius = diceSide;
    drawORect(squ);
    //draw dice number 
    dot.radius = dotSizeMini;

    switch (diceObj.diceNumber) {
        case 1:
            dot.color = "red";
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h / 2;
            dot.yBgn += squ.h / 2;
            dot.radius = dotSizeBig;
            drawDot(dot);
            break;
        case 2:
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h / 4;
            dot.yBgn += squ.h / 4;
            drawDot(dot);
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h * 3 / 4;
            dot.yBgn += squ.h * 3 / 4;
            drawDot(dot);
            break;
        case 3:
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h / 4;
            dot.yBgn += squ.h / 4;
            drawDot(dot);
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h * 2 / 4;
            dot.yBgn += squ.h * 2 / 4;
            drawDot(dot);
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h * 3 / 4;
            dot.yBgn += squ.h * 3 / 4;
            drawDot(dot);
            break;
        case 4:
            dot.color = "red";
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h / 4;
            dot.yBgn += squ.h / 4;
            drawDot(dot);
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h * 3 / 4;
            dot.yBgn += squ.h / 4;
            drawDot(dot);
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h / 4;
            dot.yBgn += squ.h * 3 / 4;
            drawDot(dot);
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h * 3 / 4;
            dot.yBgn += squ.h * 3 / 4;
            drawDot(dot);
            break;
        case 5:
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h / 4;
            dot.yBgn += squ.h / 4;
            drawDot(dot);
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h * 3 / 4;
            dot.yBgn += squ.h / 4;
            drawDot(dot);
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h / 4;
            dot.yBgn += squ.h * 3 / 4;
            drawDot(dot);
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h * 3 / 4;
            dot.yBgn += squ.h * 3 / 4;
            drawDot(dot);
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h / 2;
            dot.yBgn += squ.h / 2;
            drawDot(dot);
            break;
        case 6:
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h / 4;
            dot.yBgn += squ.h / 4;
            drawDot(dot);
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h / 4;
            dot.yBgn += squ.h * 2 / 4;
            drawDot(dot);
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h / 4;
            dot.yBgn += squ.h * 3 / 4;
            drawDot(dot);
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h * 3 / 4;
            dot.yBgn += squ.h / 4;
            drawDot(dot);
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h * 3 / 4;
            dot.yBgn += squ.h * 2 / 4;
            drawDot(dot);
            dot.xBgn = squ.xBgn; dot.yBgn = squ.yBgn;
            dot.xBgn += squ.h * 3 / 4;
            dot.yBgn += squ.h * 3 / 4;
            drawDot(dot);
            break;
        default:
            alert('error' + diceObj.diceNumber);
        }
}

//畫面重置
function painting() {
    //清空畫板
    ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    //畫格線
    if (showGrid) drawGrid(canvas.width / 10, canvas.width, canvas.height);
    //畫出每個骰子
    diceSet.forEach(dice => drawDice(dice));
}

//改變骰子數量
function changeNumbers(addOne) {
    var val = Number.parseInt(diceAmont.innerHTML);

    if (addOne != undefined) {
        val = (val + addOne) % 10;
        if (val == 0) val = 10;
        diceAmont.innerHTML = val;
    }
    
    //根據選擇的骰子數設定組數
    diceSet = diceSetGroup[val - 1];
    painting();
}

//搖骰
function rolling() {
    if (isRolling) return;
    //將滾動狀態設為true，避免快速搖晃重複計算點數
    isRolling = true;
    var iStop = 1000;
    var iInter = 100;
    var sum = 0;

    var myTimer = setInterval(function () {
        sum = 0;

        diceSet.forEach(function (dice) {
            dice.diceNumber = getDiceDigit();
            sum += dice.diceNumber;
            painting();
        });

        audio1.play();
        iStop -= iInter;

        if (iStop < 0) {
            clearInterval(myTimer);
            divMesg.innerHTML = "共" + sum + "點";
            isRolling = false;
        }
    }, iInter);
}

function pageInit() {
    let frm = document.getElementById("paintArea");
    canvas = document.getElementById("canvas");
    ctx = canvas.getContext("2d");
    //用視窗寬度判斷手機或桌機，來決定骰子大小
    let xWidth = window.outerWidth / 400;

    canvas.onclick = rolling;

    //設定加速器
    if (window.DeviceMotionEvent) {
        window.addEventListener('devicemotion', function (event) {
            var x = Math.round(event.acceleration.x, -3),
                y = Math.round(event.acceleration.y, -3),
                z = Math.round(event.acceleration.z, -3);
            var totalG = Math.abs(x) + Math.abs(y) + Math.abs(z);
            //大力搖晃才顯示
            if (totalG > 20) rolling();
        });
    } else {
        divMesg.innerHTML = "瀏覽器沒有加速器";
    }

    //骰子大小
    if (xWidth < 1) {
        //手機格式
        frm.style.width = "100%";
        diceSize = Math.round(frm.clientWidth / 7);
        document.body.style.fontSize = "70px";
        $("img")[0].width = $("img")[1].width = "150";
        $("#minNumbers").width("90");
        $("#addNumbers").width("90");
        $("#diceAmont").css({fontSize: 70});
    } else if (xWidth < 2) {
        //桌機格式
        frm.style.width = "80%";
        diceSize = 60;
        document.body.style.fontSize = "40px";
        $("img")[0].width = $("img")[1].width = "60";
        $("#divMesg").css({ fontSize: 40 });
    } else {
        //桌機格式
        frm.style.width = "60%";
        diceSize = 70;
        document.body.style.fontSize = "40px";
        $("img")[0].width = $("img")[1].width = "60";
        $("#divMesg").css({ fontSize: 40 });
    }
    canvas.width = frm.clientWidth;
    canvas.height = frm.clientHeight;

    //骰子圓邊
    diceSide = diceSize / 5;
    //骰子大點大小
    dotSizeBig = diceSize / 5;
    //骰子小點大小
    dotSizeMini = diceSize / 11;

    //初始化10組骰子的位置分配
    let w = canvas.width;
    let h = canvas.height;
    let delta = (diceSize / 2);
    let modelTmp = [];
    diceSetGroup = [];

    //第一組一顆骰子
    modelTmp = [{ x: (w / 2), y: (h / 2), diceNumber: 1 }];
    diceSetGroup.push(modelTmp);

    //第二組二顆骰子
    modelTmp = [{ x: (w / 3), y: (h / 2), diceNumber: 1 }
                    , { x: (w * 2 / 3), y: (h / 2), diceNumber: 2 }];
    diceSetGroup.push(modelTmp);

    //第三組三顆骰子
    modelTmp = [{ x: (w / 4), y: (h / 2), diceNumber: 1 }
                    , { x: (w / 2), y: (h / 2), diceNumber: 2 }
                    , { x: (w * 3 / 4), y: (h / 2), diceNumber: 3 }];
    diceSetGroup.push(modelTmp);

    //第四組四顆骰子
    modelTmp = [{ x: (w / 3), y: (h / 3), diceNumber: 1 }
                    , { x: (w / 3) * 2, y: (h / 3), diceNumber: 2 }
                    , { x: (w / 3), y: (h / 3) * 2, diceNumber: 3 }
                    , { x: (w / 3) * 2, y: (h / 3) * 2, diceNumber: 4 }];
    diceSetGroup.push(modelTmp);

    //第五組五顆骰子
    modelTmp = [{ x: (w / 3), y: (h / 3), diceNumber: 1 }
                    , { x: (w / 3) * 2, y: (h / 3), diceNumber: 2 }
                    , { x: (w / 3), y: (h / 3) * 2, diceNumber: 3 }
                    , { x: (w / 3) * 2, y: (h / 3) * 2, diceNumber: 4 }
                    , { x: (w / 2), y: (h / 2), diceNumber: 5 }];
    diceSetGroup.push(modelTmp);

    //第六組六顆骰子
    modelTmp = [{ x: (w / 4), y: (h / 3), diceNumber: 1 }
                    , { x: (w / 4) * 2, y: (h / 3), diceNumber: 2 }
                    , { x: (w / 4) * 3, y: (h / 3), diceNumber: 3 }
                    , { x: (w / 4), y: (h / 3) * 2, diceNumber: 4 }
                    , { x: (w / 4) * 2, y: (h / 3) * 2, diceNumber: 5 }
                    , { x: (w / 4) * 3, y: (h / 3) * 2, diceNumber: 6 }];
    diceSetGroup.push(modelTmp);

    //第七組七顆骰子
    modelTmp = [{ x: (w / 3), y: (h / 3), diceNumber: 1 }
                    , { x: (w / 3) * 2, y: (h / 3), diceNumber: 2 }
                    , { x: (w / 3), y: (h / 3) * 2, diceNumber: 3 }
                    , { x: (w / 3) * 2, y: (h / 3) * 2, diceNumber: 4 }
                    , { x: (w / 2), y: (h / 2), diceNumber: 5 }
                    , { x: (w / 6) * 1, y: (h / 2), diceNumber: 6 }
                    , { x: (w * 5 / 6), y: (h / 2), diceNumber: 1 }];
    diceSetGroup.push(modelTmp);

    //第八組八顆骰子
    modelTmp = [{ x: (w / 4), y: (h / 3), diceNumber: 1 }
                    , { x: (w / 4) * 2, y: (h / 3), diceNumber: 2 }
                    , { x: (w / 4) * 3, y: (h / 3), diceNumber: 3 }
                    , { x: (w / 4), y: (h / 3) * 2, diceNumber: 4 }
                    , { x: (w / 4) * 2, y: (h / 3) * 2, diceNumber: 5 }
                    , { x: (w / 4) * 3, y: (h / 3) * 2, diceNumber: 6 }
                    , { x: (w / 4) * 1.5, y: (h / 2), diceNumber: 1 }
                    , { x: (w / 4) * 2.5, y: (h / 2), diceNumber: 2 }];
    diceSetGroup.push(modelTmp);

    //第九組九顆骰子
    modelTmp = [{ x: (w / 4), y: (h / 2) * 0.55, diceNumber: 1 }
                , { x: (w / 4) * 2, y: (h / 2) * 0.55, diceNumber: 2 }
                , { x: (w / 4) * 3, y: (h / 2) * 0.55, diceNumber: 3 }
                , { x: (w / 4), y: (h / 2), diceNumber: 4 }
                , { x: (w / 4) * 2, y: (h / 2), diceNumber: 5 }
                , { x: (w / 4) * 3, y: (h / 2), diceNumber: 6 }
                , { x: (w / 4), y: (h / 2) * 1.45, diceNumber: 1 }
                , { x: (w / 4) * 2, y: (h / 2) * 1.45, diceNumber: 2 }
                , { x: (w / 4) * 3, y: (h / 2) * 1.45, diceNumber: 3 }];
    diceSetGroup.push(modelTmp);

    //第十組十顆骰子
    modelTmp = [{ x: (w / 5), y: (h / 2) * 0.55, diceNumber: 1 }
                , { x: (w / 5) * 2, y: (h / 2) * 0.55, diceNumber: 2 }
                , { x: (w / 5) * 3, y: (h / 2) * 0.55, diceNumber: 3 }
                , { x: (w / 5) * 4, y: (h / 2) * 0.55, diceNumber: 4 }
                , { x: (w / 5), y: (h / 2) * 1.45, diceNumber: 5 }
                , { x: (w / 5) * 2, y: (h / 2) * 1.45, diceNumber: 6 }
                , { x: (w / 5) * 3, y: (h / 2) * 1.45, diceNumber: 1 }
                , { x: (w / 5) * 4, y: (h / 2) * 1.45, diceNumber: 2 }
                , { x: (w / 5) * 1.5, y: (h / 2), diceNumber: 3 }
                , { x: (w / 5) * 3.5, y: (h / 2), diceNumber: 4 }];
    diceSetGroup.push(modelTmp);

    //將每個骰子的位置置中
    diceSetGroup.forEach(group => group.forEach(function (dSet) {
        dSet.x -= delta;
        dSet.y -= delta;
    }));

    changeNumbers();
}

window.onload = pageInit;
