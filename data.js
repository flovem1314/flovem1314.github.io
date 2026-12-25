/* =========================================================
   数据
   ========================================================= */
var CATS = [
  {id:'animals', name:'动物', items:[
    {k:'dog',n:'小狗',en:'Dog'},{k:'cat',n:'小猫',en:'Cat'},{k:'duck',n:'小鸭',en:'Duck'},
    {k:'chick',n:'小鸡',en:'Chick'},{k:'sheep',n:'小羊',en:'Sheep'},{k:'cow',n:'小牛',en:'Cow'},
    {k:'pig',n:'小猪',en:'Pig'},{k:'rabbit',n:'小兔',en:'Rabbit'},{k:'horse',n:'小马',en:'Horse'},
    {k:'elephant',n:'大象',en:'Elephant'},{k:'monkey',n:'猴子',en:'Monkey'},{k:'frog',n:'青蛙',en:'Frog'}
  ]},
  {id:'fruit', name:'果蔬', items:[
    {k:'apple',n:'苹果',en:'Apple'},{k:'banana',n:'香蕉',en:'Banana'},{k:'orange',n:'橘子',en:'Orange'},
    {k:'grape',n:'葡萄',en:'Grape'},{k:'watermelon',n:'西瓜',en:'Watermelon'},{k:'strawberry',n:'草莓',en:'Strawberry'},
    {k:'pear',n:'梨',en:'Pear'},{k:'carrot',n:'胡萝卜',en:'Carrot'},{k:'tomato',n:'西红柿',en:'Tomato'},
    {k:'cucumber',n:'黄瓜',en:'Cucumber'},{k:'cabbage',n:'白菜',en:'Cabbage'},{k:'corn',n:'玉米',en:'Corn'}
  ]},
  {id:'food', name:'美食', items:[
    {k:'bread',n:'面包',en:'Bread'},{k:'cake',n:'蛋糕',en:'Cake'},{k:'baozi',n:'包子',en:'Bun'},
    {k:'dumpling',n:'饺子',en:'Dumpling'},{k:'noodle',n:'面条',en:'Noodles'},{k:'rice',n:'米饭',en:'Rice'},
    {k:'friedEgg',n:'鸡蛋',en:'Egg'},{k:'milk',n:'牛奶',en:'Milk'},{k:'cookie',n:'饼干',en:'Cookie'},
    {k:'icecream',n:'冰淇淋',en:'Ice cream'},{k:'lollipop',n:'棒棒糖',en:'Lollipop'}
  ]},
  {id:'construction', name:'工程车', items:[
    {k:'excavator',n:'挖掘机',en:'Excavator'},{k:'bulldozer',n:'推土机',en:'Bulldozer'},{k:'crane',n:'吊车',en:'Crane'},
    {k:'loader',n:'铲车',en:'Loader'},{k:'roller',n:'压路机',en:'Roller'},{k:'dumptruck',n:'翻斗车',en:'Dump truck'},
    {k:'mixer',n:'搅拌车',en:'Mixer'},{k:'firetruck',n:'消防车',en:'Fire engine'},{k:'ambulance',n:'救护车',en:'Ambulance'},
    {k:'tractor',n:'拖拉机',en:'Tractor'}
  ]},
  {id:'vehicles', name:'交通工具', items:[
    {k:'train',n:'火车',en:'Train'},{k:'bus',n:'公交车',en:'Bus'},{k:'car',n:'小汽车',en:'Car'},
    {k:'plane',n:'飞机',en:'Plane'},{k:'ship',n:'轮船',en:'Ship'},{k:'bike',n:'自行车',en:'Bike'},
    {k:'moto',n:'摩托车',en:'Motorcycle'},{k:'taxi',n:'出租车',en:'Taxi'},{k:'subway',n:'地铁',en:'Subway'},
    {k:'truck',n:'卡车',en:'Truck'},{k:'balloon',n:'气球',en:'Balloon'}
  ]},
  {id:'kitchen', name:'厨房日常', items:[
    {k:'pot',n:'锅',en:'Pot'},{k:'bowl',n:'碗',en:'Bowl'},{k:'spoon',n:'勺子',en:'Spoon'},
    {k:'chopsticks',n:'筷子',en:'Chopsticks'},{k:'mug',n:'杯子',en:'Mug'},{k:'kettle',n:'水壶',en:'Kettle'},
    {k:'knife',n:'菜刀',en:'Knife'},{k:'board',n:'菜板',en:'Board'},{k:'cooker',n:'电饭锅',en:'Rice cooker'},
    {k:'fridge',n:'冰箱',en:'Fridge'},{k:'washer',n:'洗衣机',en:'Washer'}
  ]}
];

var EGG_ANIMALS = [
  {k:'duck',n:'小鸭',en:'Duck',sound:'嘎嘎嘎！小鸭摆摆屁股',hint:'（拍拍手臂，学小鸭“嘎嘎”叫）'},
  {k:'cat',n:'小猫',en:'Cat',sound:'喵——小猫伸了个懒腰',hint:'（用手当爪子，轻轻“喵”一声）'},
  {k:'dog',n:'小狗',en:'Dog',sound:'汪汪汪！小狗摇摇尾巴',hint:'（拍拍手，学小狗“汪汪”）'},
  {k:'chick',n:'小鸡',en:'Chick',sound:'叽叽叽！小鸡琢小米',hint:'（手指点头，学小鸡“叽叽”）'},
  {k:'sheep',n:'小羊',en:'Sheep',sound:'咩——小羊在吃青草',hint:'（下巴抬一点，学小羊“咩”）'},
  {k:'cow',n:'小牛',en:'Cow',sound:'哞——小牛慢悠悠走过来',hint:'（压低声音，学小牛“哞”）'}
];

var SPEAK_CARDS = [
  {w:'抱抱',en:'Bao bao · Hug',tip:'大人张开手臂，等宝宝扑进怀里：来，抱抱！'},
  {w:'蛋蛋',en:'Dan dan · Egg',tip:'敲敲鸡蛋：蛋蛋，圆圆的蛋蛋。'},
  {w:'肉肉',en:'Rou rou · Meat',tip:'吃饭时夹一筷子：这是肉肉，香香的肉肉。'},
  {w:'面面',en:'Mian mian · Noodles',tip:'端上一碗面：热乎乎的面面，吹一吹。'},
  {w:'饭饭',en:'Fan fan · Rice',tip:'开饭前说：宝宝，吃饭饭啦。'},
  {w:'菜菜',en:'Cai cai · Veggies',tip:'把青菜夹到碗里：菜菜绿绿的，啊呜一口。'},
  {w:'果果',en:'Guo guo · Fruit',tip:'洗好一个苹果：果果红红的，甜甜的。'},
  {w:'糖糖',en:'Tang tang · Candy',tip:'摊开手心：糖糖在哪里呀？'},
  {w:'水水',en:'Shui shui · Water',tip:'递上水杯：喝一口水水，咕咚。'},
  {w:'帽帽',en:'Mao mao · Hat',tip:'出门前把帽子递过去：戴帽帽，出门玩。'},
  {w:'鞋鞋',en:'Xie xie · Shoes',tip:'蹲下来：穿鞋鞋，我们去散步。'},
  {w:'灯灯',en:'Deng deng · Light',tip:'抱着宝宝指灯：灯灯亮了，亮堂堂。'}
];

var ACT_CARDS = [
  {w:'和我一起拍三下手',en:'Clap three times!',tip:'大人数“一、二、三”，边数边和宝宝拍手。'},
  {w:'摸摸自己的小脑袋',en:'Pat your head!',tip:'大人先摸自己的头，再轻轻摸宝宝的头。'},
  {w:'跺跺小脚，咚咚响',en:'Stamp your feet!',tip:'一起跺脚，配上“咚、咚”的声音。'},
  {w:'举高高，飞起来',en:'Up so high!',tip:'大人抱住宝宝腋下轻轻举起，注意护好脖子。'},
  {w:'挥挥手，说再见',en:'Wave bye-bye!',tip:'一边挥手一边说“再见”，重复三遍。'},
  {w:'抱一抱妈妈',en:'Give a big hug!',tip:'张开手说：来，抱一抱，抱得紧紧的。'},
  {w:'蹲一蹲，像小青蛙',en:'Squat down!',tip:'大人示范蹲下，再“呱”一声跳起来。'},
  {w:'转个圈圈',en:'Spin around!',tip:'拉着宝宝的手慢慢转半圈，别转太快。'},
  {w:'拍拍小肚子',en:'Pat your tummy!',tip:'边拍边说：肚子圆鼓鼓，吃饱啦。'},
  {w:'指指小鼻子',en:'Touch your nose!',tip:'大人先指自己的鼻子，再问宝宝：“鼻子呢？”'},
  {w:'学小猫叫一声',en:'Meow like a cat!',tip:'一起“喵——”，看谁叫得像。'},
  {w:'小手藏起来，不见了',en:'Hide your hands!',tip:'把手藏到背后，再说“哇，出来啦”。'}
];

/* 找谁呀用的题库（动物 + 果蔬 + 美食） */
var FIND_POOL = CATS[0].items.concat(CATS[1].items).concat(CATS[2].items);

/* 嘀嘀出发的 12 种车船 */
var GO_LIST = [
  {k:'car',n:'小汽车'},{k:'train',n:'火车'},{k:'firetruck',n:'消防车'},{k:'excavator',n:'挖掘机'},
  {k:'crane',n:'吊车'},{k:'loader',n:'铲车'},{k:'roller',n:'压路机'},{k:'dumptruck',n:'翻斗车'},
  {k:'bus',n:'公交车'},{k:'plane',n:'小飞机'},{k:'ship',n:'小轮船'},{k:'ambulance',n:'救护车'}
];

var HONKS = ['嘟嘟——','嘀嘀——','叭叭——','呜——'];
