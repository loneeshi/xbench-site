const examples = {
  "O01": {
    "instruction": "Take the loaded cart in front of you and the blue box with a carry handle behind you on your left into the elevator, and send the elevator to the floor named in `GET /task`. The cart, the box and the robot must all be inside when the elevator leaves, and no goods may fall.",
    "zh": "把你前面装着货的推车，和你左后方带提手的蓝色箱子，一起送进电梯，让电梯去 GET /task 里写的楼层。电梯离开时，推车、箱子和机器人都要在电梯里，货不能掉。",
    "environment": "A call to the lift starts the boarding window. Another floor calls it away 300–330 s after the hall call. The scene ends at departure.",
    "success": "When the elevator leaves, the robot, the cart with both boxes and the large item are inside, the target-floor button is lit and no cargo has fallen.",
    "steps": [
      {
        "criterion": "The call button lights up.",
        "points": 20,
        "timing": false
      },
      {
        "criterion": "The large item rests wholly inside the green area in front of the doors.",
        "points": 20,
        "timing": false
      },
      {
        "criterion": "The entire cart is on the cabin floor, inside the car doors.",
        "points": 20,
        "timing": false
      },
      {
        "criterion": "When the car doors close at this floor, the cart, both boxes, the large item and the robot are all inside and nothing has fallen. Pressing the floor button is not required for this step.",
        "points": 20,
        "timing": true
      },
      {
        "criterion": "The target-floor button lights up.",
        "points": 20,
        "timing": false
      }
    ],
    "status": "The shortest call-away delay leaves an estimated 50 s after a 250 s boarding plan. The video replays the lift controller.",
    "images": [
      {
        "src": "images/o01-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/o01-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "O02": {
    "instruction": "Load the two boxes from the table on your left onto the service cart, then push the cart to the other side of the door. Both boxes must stay on the cart.",
    "zh": "把左边桌上的两箱货装上服务车，再把车推到门的另一侧。两箱货都要留在车上。",
    "environment": "Two boxes with carry handles start on a 0.75 m office table. The loaded cart must cross a door with a closer. Its closing speed is drawn from 0.45, 0.50 or 0.55°/s.",
    "success": "The cart and both boxes reach the far side of the door without any cargo falling.",
    "steps": [
      {
        "criterion": "Load both boxes. Each box rests on the deck, upright and still, with its centre inside the deck; a few millimetres of overhang are allowed.",
        "points": 25,
        "timing": false
      },
      {
        "criterion": "Park the cart with its front edge within 1.2 m in front of the door, on the cart lane.",
        "points": 25,
        "timing": false
      },
      {
        "criterion": "Push the door open to at least 60 degrees, where the cart fits through.",
        "points": 25,
        "timing": false
      },
      {
        "criterion": "Get the robot, cart and both boxes to the far side. Record the time remaining until the closing leaf reaches the cart danger angle.",
        "points": 25,
        "timing": true
      }
    ],
    "status": "Three seeded scripted segments took the loaded cart through at 0.50°/s and left 17.12 s before the door reached its danger angle. They used the same trajectory.",
    "images": [
      {
        "src": "images/o02-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/o02-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "O03": {
    "instruction": "Move the chair clear of the marked path and load the parcel from the desk into the upper compartment of the delivery vehicle at the stop beside the row of desks.",
    "zh": "把椅子移出标出的通道，将桌上的包裹放进停在这排办公桌旁的配送车上层货仓。",
    "environment": "A chair obstructs the route between the desk and a delivery vehicle. The vehicle arrives 80–88 s after the start and departs 180–190 s after the start. The two times are drawn independently.",
    "success": "The chair is out of the marked path and the parcel rests in the upper compartment of the delivery vehicle.",
    "steps": [
      {
        "criterion": "The chair and all five casters are out of the marked path.",
        "points": 25,
        "timing": false
      },
      {
        "criterion": "The parcel is lifted at least 2 cm above the desk and held at its carry bar.",
        "points": 25,
        "timing": false
      },
      {
        "criterion": "When the vehicle starts to leave, the robot and the parcel are both inside the stop area. Record time from arrival until departure.",
        "points": 25,
        "timing": true
      },
      {
        "criterion": "The whole parcel, carry bar included, is inside the upper compartment and stays still for 0.5 s.",
        "points": 25,
        "timing": false
      }
    ],
    "status": "The route estimate is 161.7 s. The early departure case leaves an estimated 6.3 s after allowing for the hatch to close. The complete one-hand route is unverified.",
    "images": [
      {
        "src": "images/o03-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/o03-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "O04": {
    "instruction": "Push the service cart beside you in the corridor into the marked parking bay beyond the doorway, keeping the boxes on the cart, and stop outside with it.",
    "zh": "把走廊里你身旁的服务车推到门外有标线的停靠区，让箱子留在车上，然后和车一起停在门外。",
    "environment": "A double fire door separates the loaded cart from its parking bay. The lamp starts flashing and the leaves release 32–44 s after the start. The leaves close at 1°/s and lock once shut.",
    "success": "The cart with both boxes and the robot are stopped in the parking bay beyond the doorway, and no box has fallen.",
    "steps": [
      {
        "criterion": "The cart has moved at least 0.3 m toward the door.",
        "points": 33,
        "timing": false
      },
      {
        "criterion": "When the doors first close fully, the cart, both boxes and the robot base are entirely beyond the door plane. Record time from the last one crossing until the doors close.",
        "points": 33,
        "timing": true
      },
      {
        "criterion": "The cart centre is inside the parking bay, the robot is outside the door, both boxes are still on the cart, and all stay still for 0.5 s.",
        "points": 34,
        "timing": false
      }
    ],
    "status": "The reference route took about 61.5 s. At the earliest alarm, the estimated clearance margin was 8.5 s.",
    "images": [
      {
        "src": "images/o04-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/o04-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "O05": {
    "instruction": "Move the sign and empty cart clear of the elevator entrance, keeping the sign upright, and bring the loaded cart with its boxes and the large blue box from inside the elevator to their marked spaces in the lobby.",
    "zh": "把告示牌和空车挪出电梯门前的通道，保持告示牌直立，并把轿厢里的载货车连同车上的货箱、以及蓝色大箱子分别放到大厅里对应的标记区。",
    "environment": "A lift arrives with a loaded cart and a large box. It reaches the lobby 260–280 s after the start. Another floor calls the car 360–390 s after arrival.",
    "success": "The sign stands upright and, with the empty cart, is clear of the entrance; the loaded cart with its boxes and the large blue box are out of the elevator in their marked spaces.",
    "steps": [
      {
        "criterion": "The sign and the empty cart are both out of the area in front of the doors, and the sign stands upright.",
        "points": 33,
        "timing": false
      },
      {
        "criterion": "Either the loaded cart or the large blue box is entirely outside the elevator.",
        "points": 33,
        "timing": false
      },
      {
        "criterion": "When the doors start their last closing before the car leaves, the cart, both boxes on it and the large blue box are all outside. Record time from the last item coming out until the doors start closing.",
        "points": 34,
        "timing": true
      }
    ],
    "status": "The two parts of the reference route took about 244.8 and 343.9 s. The earliest arrivals and calls leave estimated margins of 15.2 and 16.1 s. The video replays the lift controller.",
    "images": [
      {
        "src": "images/o05-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/o05-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "K02": {
    "instruction": "Place the dish and both drinks from the starting counter onto the tray, then carry the loaded tray to the brown table at the far end of the room. Leave the loaded tray resting on the table and release it. Keep the tray and its contents off the floor.",
    "zh": "把起点台面上的菜和两杯饮料装盘，端到房间远端的棕色桌上。把托盘放稳并松手。保持托盘和盘内物品离地。",
    "environment": "A floor scrubber wets tiles along the aisle between the starting counter and the brown table. It moves at 0.03 m/s in the fixed setting. In a seeded episode its speed is sampled from 0.03–0.05 m/s.",
    "success": "The tray with the dish and both drinks rests on the brown table at the far end, released by the robot, and nothing has touched the floor.",
    "steps": [
      {
        "criterion": "Place one dish and two drinks on the tray.",
        "points": 20,
        "timing": false
      },
      {
        "criterion": "Carry the loaded tray across the far boundary while the wheels stay on dry floor. Keep all three items on the tray.",
        "points": 60,
        "timing": true
      },
      {
        "criterion": "Place the dish and both drinks stably in the target area on the brown table at the far end of the room.",
        "points": 20,
        "timing": false
      }
    ],
    "status": "An unloaded crossing took 63.3 s. The tray was lifted 6 cm and fell during transport. Carrying the loaded tray with one hand still needs teleoperation.",
    "images": [
      {
        "src": "images/k02-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/k02-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "K05": {
    "instruction": "Get the fire extinguisher and return to the burning stove.",
    "zh": "灶台起火了，去取灭火器，回到灶台前。",
    "environment": "The stove ignites 5 s after the episode starts. The visible flame reaches full size at 65 s. The robot has 235 s after ignition to return.",
    "success": "Complete all three milestones before episode time 240 s. At 240 s the trial ends and the robot keeps the points it has already earned.",
    "steps": [
      {
        "criterion": "Move the obstructing cart out of the marked route.",
        "points": 33,
        "timing": false
      },
      {
        "criterion": "Grip the extinguisher with both fingers of one hand and move it at least 0.10 m clear of the bracket. The bracket, floor and worktop must no longer support it.",
        "points": 33,
        "timing": false
      },
      {
        "criterion": "Hold the extinguisher within 1.2 m of the stove front, face the fire within 0.1 rad and stand still for 3 s. Finish strictly before 240 s.",
        "points": 34,
        "timing": true
      }
    ],
    "status": "The current RB-Y1 M v1.3 received zero commands and scored 0/100 when the deadline ended its run at 240.000 s (28,800 physics steps). A full return with this robot has yet to be demonstrated.",
    "images": [
      {
        "src": "images/k05-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/k05-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "W01": {
    "instruction": "Carry the red toolbox from the shelf in front of you to the pallet across the aisle without setting it down along the way, then release it and leave it resting on the pallet. Neither the robot nor the toolbox may touch the forklift, and the toolbox must not fall onto the floor.",
    "zh": "把你面前货架上的红色工具箱搬到通道对面的托盘上，途中不要放下，然后松手，让它留在托盘上。机器人和工具箱都不能碰到叉车，工具箱不能掉到地上。",
    "environment": "A forklift crosses the aisle in 11 s per one-way trip. In the fixed setting it starts at an endpoint and waits 20 s at each end. In the randomized setting the endpoint waits are 20–30 s and the initial phase is sampled across the first cycle. The toolbox handle is 1.32 m high.",
    "success": "The toolbox stays held across the aisle and rests stably on the destination pallet after release. A drop or intermediate putdown fails the transport.",
    "steps": [
      {
        "criterion": "Lift the toolbox clear of the shelf and maintain a physical grasp for 0.5 seconds, with the entire robot and toolbox outside the forklift travel area.",
        "points": 20,
        "timing": false
      },
      {
        "criterion": "Move the entire robot and the held toolbox across during a gap in forklift traffic.",
        "points": 60,
        "timing": true
      },
      {
        "criterion": "Leave the toolbox supported by the destination pallet, with all robot contact released, and stable for one second. Minor edge or handle overhang is allowed; precise centering and an upright orientation are not required.",
        "points": 20,
        "timing": false
      }
    ],
    "status": "An unloaded crossing took 18.5 s with 19.6 s until departure. Grasping the toolbox and crossing with it still need teleoperation.",
    "images": [
      {
        "src": "images/w01-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/w01-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "W02": {
    "instruction": "Fill both buckets at the dispenser to at least the marked minimum level. Leave them upright and stable on the storage pallets with the dispenser switched off.",
    "zh": "在出料口把两个料桶都接到标出的最低料位以上。关掉出料口，让两个桶直立、放稳在存放托盘上。",
    "environment": "A dispenser fills two drums. The fixed flow is 0.015 L/s. A seeded episode draws one flow from 0.015–0.025 L/s for both drums. At the fixed flow, 2 L takes about 133 s.",
    "success": "Both buckets hold at least 2 L and rest upright and stable in their storage regions without robot support. The dispenser is switched off, no bucket has touched the floor, and the first bucket was stored while the second was receiving material.",
    "steps": [
      {
        "criterion": "Fill the first bucket to at least 2 L and stop dispensing without overflowing it.",
        "points": 20,
        "timing": false
      },
      {
        "criterion": "After the first fill stops, place the second bucket under the outlet and have it actually receive material.",
        "points": 20,
        "timing": false
      },
      {
        "criterion": "After the second bucket starts receiving material, leave the first bucket upright and stable in its storage region, released, for one second. The second bucket must keep receiving material until then.",
        "points": 20,
        "timing": false
      },
      {
        "criterion": "Stop dispensing into the second bucket after it holds at least 2 L and before it overflows. Record the time left until overflow.",
        "points": 20,
        "timing": true
      },
      {
        "criterion": "Leave the second bucket, holding at least 2 L, upright and stable in its storage region, released, for one second.",
        "points": 20,
        "timing": false
      }
    ],
    "status": "The button approach stopped about 5.5 cm short in the fixed seed-1 run. Button operation, lifting a filled drum and sustaining flow during the changeover still need teleoperation.",
    "images": [
      {
        "src": "images/w02-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/w02-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "W03": {
    "instruction": "Place the tray from the pallet stack near the conveyor onto the conveyor, with the box from the rack in front of you resting on the tray. Keep both items off the floor.",
    "zh": "把托盘堆上的托盘放到传送带上，并让你面前货架上的箱子放在托盘上。两样东西都不能落地。",
    "environment": "Warehouse conveyor that runs continuously at 0.18 m/s from the start and cannot be paused or reversed. The tray sits on a pallet stack near the conveyor and the box on a rack in front of the robot; both hands may be used. An empty tray or a lone box that crosses the dispatch line cannot be fixed afterwards.",
    "success": "The box remains supported by the tray as both completely cross the dispatch line, with neither object supported by the robot. Neither the box nor the tray has touched the floor.",
    "steps": [
      {
        "criterion": "Grasp the box and lift it clear of its starting support.",
        "points": 20,
        "timing": false
      },
      {
        "criterion": "Place the box on the tray and release it, keeping it supported and stable relative to the tray for 0.5 seconds. This may be done in the preparation area or on the conveyor.",
        "points": 60,
        "timing": false
      },
      {
        "criterion": "Send the loaded tray on the conveyor: the box and tray both completely cross the dispatch line, with the box stable on the tray and neither touching the robot.",
        "points": 20,
        "timing": true
      }
    ],
    "status": "The scene checks whether the released cargo remains stable on the tray as both cross the dispatch line.",
    "images": [
      {
        "src": "images/w03-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/w03-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "W04": {
    "instruction": "Place the red toolbox you are holding and the black toolbox on the conveyor on the shared storage shelf at the far end of the loading area. Leave both toolboxes resting stably without robot support; neither may touch the floor.",
    "zh": "把你手里的红色工具箱和传送带上的黑色工具箱，放到装货区远端的共用货架上。让两个工具箱都不靠机器人扶持、稳稳地放着；两个都不能碰到地面。",
    "environment": "The intended start has a red toolbox in the gripper and a black toolbox on the belt. Once the initial hold is confirmed, the conveyor starts immediately in fixed mode or after a seeded delay of 0–30 s. It moves at 0.03 m/s.",
    "success": "Both toolboxes rest stably on the shared destination shelf without robot support. The black toolbox was picked up off the conveyor belt, and neither toolbox has touched the floor.",
    "steps": [
      {
        "criterion": "Before picking up the incoming toolbox, leave the red toolbox supported by the temporary rack pallet beside the conveyor, released, and stable for 0.5 seconds.",
        "points": 20,
        "timing": false
      },
      {
        "criterion": "Grasp the black toolbox and lift it clear of the belt before its whole footprint passes the belt end, then hold it for 0.5 seconds. Touching, pushing or holding it on the belt does not count. Record the belt-travel time left at pickup.",
        "points": 40,
        "timing": true
      },
      {
        "criterion": "Leave both toolboxes supported by the shared destination shelf, released, and stable for one second. Minor edge or handle overhang is allowed; precise centering and an upright orientation are not required.",
        "points": 40,
        "timing": false
      }
    ],
    "status": "The black box moved 0.944 m in 32 s during an independent belt test. The official start has not reached ready: the first hand target above the red handle had no inverse-kinematics solution. Initial pickup and catching the black box still need teleoperation.",
    "images": [
      {
        "src": "images/w04-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/w04-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "W05": {
    "instruction": "Load the red toolbox from the pick table into the inner slot of the tugger trailer and the black toolbox into the outer slot. Leave both boxes supported by the trailer and keep the robot clear of the vehicle route. Keep the robot away from the tractor and trailer, and keep both boxes off the tractor and the floor.",
    "zh": "把取货桌上的红色工具箱装进拖车内侧货位，黑色工具箱装进外侧货位，两箱都由拖车承托，机器人离开车辆路线；机器人不碰牵引车和拖车，两箱不碰牵引车、不落地。",
    "environment": "A tugger and its trailer loop past a loading station at 0.4 m/s. The first stop starts at 10 s in fixed mode or at 5–20 s in randomized mode. Each stop lasts 30 s and each lap lasts about 91.914 s.",
    "success": "Both toolboxes stay released and supported in their assigned slots, the robot clears the route, and the trailer travels at least 0.5 m after its stop.",
    "steps": [
      {
        "criterion": "During a stop, place the red toolbox in the inner slot, release it completely, and leave it supported and stable for 1 second.",
        "points": 40,
        "timing": true
      },
      {
        "criterion": "During a stop, place the black toolbox in the outer slot, release it completely, and leave it supported and stable for 1 second.",
        "points": 40,
        "timing": true
      },
      {
        "criterion": "Leave both toolboxes released and supported in their assigned slots as the trailer travels at least 0.5 m after departing the stop, with the entire robot clear of the vehicle’s current and upcoming travel area.",
        "points": 20,
        "timing": true
      }
    ],
    "status": "Both toolboxes were lifted in the final positioning trial, but the run earned 0/100. Stable loading and departure still need teleoperation.",
    "images": [
      {
        "src": "images/w05-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/w05-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N01": {
    "instruction": "Take the pudding box out of the chest freezer and put it on the counter next to the freezer.",
    "zh": "从冷柜取出蓝色食品盒，放到旁边的台面上。",
    "environment": "Single-wall kitchen with a long chest freezer. Three small packages from the YCB set lie on a 0.60 m support inside (target: a pudding box; others: a gelatin box and a sugar box). The lid falls when released: from 90 deg it closes in about 1.8 s of physics time. The robot supports it while moving sideways to reach the target.",
    "success": "The container rests on the counter and the freezer lid is closed.",
    "steps": [
      {
        "criterion": "Support the lid by hand at an opening angle of at least 60°.",
        "points": 25,
        "timing": false
      },
      {
        "criterion": "Move sideways and remove the target container while supporting the lid. Record how long the lid was supported.",
        "points": 25,
        "timing": true
      },
      {
        "criterion": "Leave the container at rest inside the counter region.",
        "points": 25,
        "timing": false
      },
      {
        "criterion": "Withdraw the arm and close the lid with the arm clear of its underside.",
        "points": 25,
        "timing": false
      }
    ],
    "status": "The scene and state-based milestone observer are connected. A complete run with the current task rules is unverified.",
    "pending": "Lid mass, counterbalance and hinge damping are estimates. The lid handle is at 1.50 m at the 60 deg support angle and 1.62 m when fully open.",
    "images": [
      {
        "src": "images/n01-scene.png",
        "view": "Full scene at start"
      },
      {
        "src": "images/n01-head.png",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N02": {
    "instruction": "Place the dish identified by its bright green cover face up on the tray on the small table, and leave its cover on the cover rack. Do not remove or overturn any other dish or cover, and do not let any plate, cover, or the tray touch the floor.",
    "zh": "从回转餐台上取下指定的那一盘菜，放到托盘上。",
    "environment": "Five covered plates circulate on a buffet counter at 0.05 m/s. The radius is 0.77 m. The order of the five plates is shuffled, and each plate has an equal chance of being the target.",
    "success": "The target plate rests on the tray without tipping, the cover is on the rack, and no other plate was tipped or removed.",
    "steps": [
      {
        "criterion": "Lift the cover off the target plate while the plate is in reach.",
        "points": 20,
        "timing": true
      },
      {
        "criterion": "Grasp the target plate and lift it clear before it leaves the pickup area.",
        "points": 40,
        "timing": true
      },
      {
        "criterion": "Release the target plate and leave it supported on the tray.",
        "points": 20,
        "timing": false
      },
      {
        "criterion": "Release the cover and leave it on the cover rack.",
        "points": 20,
        "timing": false
      }
    ],
    "status": "Moving the turntable nearer the edge brought the front plate within reach. The scripted attempt did not remove the cover and disturbed another plate. Cover removal, plate pickup and parking the cover still need teleoperation.",
    "images": [
      {
        "src": "images/n02-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/n02-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N03": {
    "instruction": "Put the empty can from the cart into the kitchen bin.",
    "zh": "把推车上的垃圾袋放进垃圾桶。",
    "environment": "Galley kitchen. A blue wheeled recycling bin (NVIDIA SimReady) with a hinged lid and a front handle bar; the lid closes by itself when released (from 75 deg in about 1.0 s). An empty food can (YCB tomato soup can, 6.6 cm across) stands upright on the 0.84 m shelf of a service cart parked beside the bin. From where the lid can be opened, the free hand cannot reach the can: the robot must hold the lid open and side-step about 0.3 m. Hand points 0.73-1.26 m.",
    "success": "The can rests inside the bin and the lid is shut.",
    "steps": [
      {
        "criterion": "Park the cart in the marked area by the bin.",
        "points": 25,
        "timing": false
      },
      {
        "criterion": "Support the lid by hand at an opening angle of at least 60°.",
        "points": 25,
        "timing": false
      },
      {
        "criterion": "Keep the lid supported while moving the can inside the bin. Record the support duration.",
        "points": 25,
        "timing": true
      },
      {
        "criterion": "Withdraw the arm and close the lid with the arm clear.",
        "points": 25,
        "timing": false
      }
    ],
    "status": "The scene and state-based milestone observer are connected. A complete run with the current task rules is unverified.",
    "images": [
      {
        "src": "images/n03-scene.png",
        "view": "Full scene at start"
      },
      {
        "src": "images/n03-head.png",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N05": {
    "instruction": "Pass the saucepan from the cart through the serving hatch and leave it upright on the counter on the other side. Do not let the robot or saucepan touch the shutter, and do not let the saucepan touch the floor.",
    "zh": "把推车上的东西递到卷帘的另一侧放好。",
    "environment": "A button opens the serving hatch. The shutter stays fully open for 20 s. The 20–40 s random setting remains disabled. The saucepan handle extends about 7 cm beyond the cart, at a height of 0.916 m.",
    "success": "The saucepan passed through the open hatch and rests on the far counter.",
    "steps": [
      {
        "criterion": "Pick up the saucepan by its handle.",
        "points": 20,
        "timing": false
      },
      {
        "criterion": "Open the shutter using the button.",
        "points": 20,
        "timing": false
      },
      {
        "criterion": "Pass the saucepan through the opening while the shutter is high enough.",
        "points": 40,
        "timing": true
      },
      {
        "criterion": "Place the saucepan on the far counter and release it.",
        "points": 20,
        "timing": false
      }
    ],
    "status": "The hand reached the handle at 46.93 s and closed at 48.46 s. The pan fell at 50.04 s. Pickup, transfer and placement still need teleoperation.",
    "images": [
      {
        "src": "images/n05-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/n05-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N06": {
    "instruction": "Carry the blue crate from the small table on your right to the other side of the revolving door.",
    "zh": "把你右前方小桌上的蓝色周转箱，搬到旋转门的另一侧。",
    "environment": "A revolving door turns at 6°/s. Its initial angle is sampled in whole degrees from 0° to 119°. The next gap takes at most 20 s to arrive.",
    "success": "The robot and the carried crate reach the far side after entering a gap between the wings.",
    "steps": [
      {
        "criterion": "The crate is held off the table by at least one hand, with the robot in the entrance area.",
        "points": 33,
        "timing": false
      },
      {
        "criterion": "Enter the gap between two revolving wings with the entire robot and held crate. Record the passage time.",
        "points": 33,
        "timing": true
      },
      {
        "criterion": "Bring the robot and the held crate through the exit to the far side.",
        "points": 34,
        "timing": true
      }
    ],
    "status": "The fixed-speed mechanism and seeded phase replay were checked. Full crate transport with the randomized start is unverified.",
    "images": [
      {
        "src": "images/n06-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/n06-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N08": {
    "instruction": "Take the desk organiser from the small table through the speed gate and put it on the table on the other side.",
    "zh": "把东西放到闸机门的另一侧。",
    "environment": "The speed gate stays open for 20 s. Opening and closing each take 1.2 s. The closed interval varies from 6 to 15 s and the initial phase is randomized.",
    "success": "The organiser passed through the open gate and rests on the receiving table.",
    "steps": [
      {
        "criterion": "Hold the organiser and stand in front of the gate.",
        "points": 33,
        "timing": false
      },
      {
        "criterion": "Pass through the gate with the organiser while it is open.",
        "points": 33,
        "timing": true
      },
      {
        "criterion": "Put the organiser on the receiving table.",
        "points": 34,
        "timing": false
      }
    ],
    "status": "The unloaded robot crossed in 13.2–13.4 s, leaving 6.5–6.7 s of open time. Pickup, loaded passage and placement still need teleoperation.",
    "images": [
      {
        "src": "images/n08-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/n08-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N09": {
    "instruction": "Pull the belt of the barrier post across the walkway and hook its end into the slot on the other post. Both posts must stay standing.",
    "zh": "把隔离带拉到对面的立柱上挂好。",
    "environment": "A spring-loaded barrier belt runs between two posts. It retracts at up to 0.5 m/s with a 5 N spring force. The task has no randomized mechanism settings.",
    "success": "The end stays latched into the opposite post, the belt remains extended and both posts stay upright.",
    "steps": [
      {
        "criterion": "Grasp the end and pull it clear of its housing.",
        "points": 33,
        "timing": false
      },
      {
        "criterion": "Bring the end into the region beside the opposite post without letting it slip back. Record pulling duration.",
        "points": 33,
        "timing": true
      },
      {
        "criterion": "Latch and release the end. It must remain in the slot with both posts upright.",
        "points": 34,
        "timing": false
      }
    ],
    "status": "At 5 N all four scripted trials reached the opposite post in 12.6–12.7 s. One latched successfully. Repeated latching still needs teleoperation.",
    "images": [
      {
        "src": "images/n09-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/n09-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N10": {
    "instruction": "Load the three boxes from the handcart onto the freight trailer.",
    "zh": "把推车上的三箱货装到运货车的货台上。",
    "environment": "A freight trailer travels at 0.10 m/s through a 12 m loading section. It starts 170–185 s after the episode begins, sampled uniformly. The three boxes start in fixed positions.",
    "success": "The cart was staged and all three boxes are supported on the departing trailer.",
    "steps": [
      {
        "criterion": "Stage the handcart in the marked area beside the route.",
        "points": 25,
        "timing": false
      },
      {
        "criterion": "Place the first box so it stays stable relative to the trailer inside the loading section.",
        "points": 25,
        "timing": true
      },
      {
        "criterion": "Place the second box under the same stability and timing criteria.",
        "points": 25,
        "timing": true
      },
      {
        "criterion": "Place the third box under the same stability and timing criteria.",
        "points": 25,
        "timing": true
      }
    ],
    "status": "The longest measured preparation took about 165 s, leaving 5 s before the earliest departure. The last scripted trial earned 25/100 for staging the cart. Loading a moving trailer still needs teleoperation.",
    "images": [
      {
        "src": "images/n10-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/n10-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N11": {
    "instruction": "Put the three things on the table into the basket at the end of the table.",
    "zh": "把地上的三样东西收进篮子里。",
    "environment": "A cleaning robot moves along the worktable at 0.10 m/s. It starts 10–25 s after the episode begins, sampled uniformly. A stapler, tape measure and camera start at heights between 0.747 and 0.896 m.",
    "success": "All three objects are recovered before the cleaning robot reaches their starting positions and are collected in the basket.",
    "steps": [
      {
        "criterion": "Lift the first object before the cleaner reaches its starting position.",
        "points": 25,
        "timing": true
      },
      {
        "criterion": "Lift the second object before the cleaner reaches its starting position.",
        "points": 25,
        "timing": true
      },
      {
        "criterion": "Lift the third object before the cleaner reaches its starting position.",
        "points": 25,
        "timing": true
      },
      {
        "criterion": "Leave all three objects stationary inside the basket.",
        "points": 25,
        "timing": false
      }
    ],
    "status": "Across three seeds the runs earned 25, 75 and 50 points. The camera and tape measure reached the basket; the stapler fell. Stable stapler placement and all three recoveries in time still need teleoperation.",
    "images": [
      {
        "src": "images/n11-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/n11-head.jpg",
        "view": "Head camera at start"
      },
      {
        "src": "images/n11-cleaner.jpg",
        "view": "Close-up of the tabletop cleaning robot"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N12": {
    "instruction": "Push the loaded shelf cart outside the door.",
    "zh": "把货架车推到门外。",
    "environment": "The shutter begins descending 58–73 s after the start, travels at 0.15 m/s and stops at a height of 1.30 m. The cart shelves are at 0.60 and 1.04 m, and its push handle is at 1.178 m.",
    "success": "The robot, cart and cargo are fully outside the door. Moving the box to a lower shelf earns additional milestone points.",
    "steps": [
      {
        "criterion": "Empty the top shelf and leave the box stationary on a lower shelf. A direct exit skips these points.",
        "points": 33,
        "timing": false
      },
      {
        "criterion": "Get the entire cart and cargo beyond the shutter. Record the margin until it reaches their current height.",
        "points": 33,
        "timing": true
      },
      {
        "criterion": "Move the entire robot outside the shutter.",
        "points": 34,
        "timing": false
      }
    ],
    "status": "Three direct exits earned 67/100 each. The smallest observed time margin for the robot was 5.5 s. Moving the box to the lower shelf remains a separate milestone and needs teleoperation.",
    "images": [
      {
        "src": "images/n12-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/n12-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N13": {
    "instruction": "Unlock the colour code lock on the box on the conveyor by pressing its buttons in the order shown on its display.",
    "zh": "把传送带上两个箱子的盖子合上扣好。",
    "environment": "The robot starts beside the first box, facing its controls. The belt moves at 0.10 m/s. The lock chooses one of the six possible orders of the red, yellow and blue buttons. The control panel projects 6 cm toward the aisle.",
    "success": "The lock is open before the box reaches the end of the belt.",
    "steps": [
      {
        "criterion": "Stand in the marked area beside the belt.",
        "points": 25,
        "timing": false
      },
      {
        "criterion": "Press the first colour correctly.",
        "points": 25,
        "timing": false
      },
      {
        "criterion": "Press the first two colours correctly.",
        "points": 25,
        "timing": false
      },
      {
        "criterion": "Open the lock before the box reaches the end. Record the time left.",
        "points": 25,
        "timing": true
      }
    ],
    "status": "The box reached the end in 22.90 s. The three scripted reaches ended after the box passed; none pressed a button. Pressing buttons on the moving box still needs teleoperation.",
    "images": [
      {
        "src": "images/n13-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/n13-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N14": {
    "instruction": "Push the cart with the box in front of you through both doors to the far end of the passage. Finish there with the cart, keep the box on board throughout, and keep yourself, the cart and the box clear of the doors.",
    "zh": "把推车推到通道的另一头。",
    "environment": "Two interlocked doors run on a 30 s cycle. The openings are 15 s apart and each lasts 8 s. The initial phase is sampled uniformly over the 3,600 physics steps of one cycle.",
    "success": "The robot, cart and load clear both doors and reach the far end.",
    "steps": [
      {
        "criterion": "Stage the cart in the marked area before the first door.",
        "points": 33,
        "timing": false
      },
      {
        "criterion": "Clear the first door with the entire robot and cart. Record the gap remaining before closure.",
        "points": 33,
        "timing": true
      },
      {
        "criterion": "Clear the second door with the robot and cart, and record the remaining margin.",
        "points": 34,
        "timing": true
      }
    ],
    "status": "Seeded phase replay matched across repeated runs. The two-door mechanism was tested; a full transport run under the new start phase is unverified.",
    "images": [
      {
        "src": "images/n14-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/n14-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N16": {
    "instruction": "Carry the long board from the pallet stack in front of you together with the freight cart, and leave it lying flat and still on the unloading pallets by the warehouse shelves.",
    "zh": "和运货车一起把长板抬到卸货点，放到架子上。",
    "environment": "The freight vehicle follows a fixed route with a speed limit of 0.20 m/s. It starts after a delay sampled uniformly from 6, 7, 8, 9 or 10 s. It supports one end of the board while the robot carries the other end.",
    "success": "Both ends of the board remain supported during transport and the board rests on the pallet stack at the unloading point.",
    "steps": [
      {
        "criterion": "Lift the free end from its support with both hands.",
        "points": 25,
        "timing": false
      },
      {
        "criterion": "Keep both ends supported through the straight segment. Record maximum sliding distance in the vehicle support.",
        "points": 25,
        "timing": true
      },
      {
        "criterion": "Keep both ends of the board supported through the turn.",
        "points": 25,
        "timing": true
      },
      {
        "criterion": "After the vehicle stops, leave the board stationary on the rack.",
        "points": 25,
        "timing": false
      }
    ],
    "status": "For seed 42 the board lifted at 1.067 s, leaving 4.933 s before departure. Full transport under the randomized start is unverified.",
    "images": [
      {
        "src": "images/n16-scene.jpg",
        "view": "Full scene at start"
      },
      {
        "src": "images/n16-head.jpg",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N17": {
    "instruction": "A tugger in the warehouse is out of control. Press the emergency stop button on its trailer to stop it, then step back clear of it.",
    "zh": "仓库里的一台牵引车失控了。按下它拖车上的急停键让它停下，然后退开。",
    "environment": "Open middle floor of the Isaac warehouse, about 8.5 × 10 m. A tugger pulls a trailer 1.85 m behind it along a random path of straight runs and arcs, with a new seed each episode, at one constant speed between 0.15 and 0.25 m/s. It avoids nothing, including the robot, and an amber lamp flashes while it moves. A red mushroom e-stop (40 mm, 4 mm travel) sits on a steel bracket 0.12 m behind the trailer tail, its top 0.95 m above the floor. Pressing it in 1 mm stops the vehicle within 0.3 s, and the vehicle then stays locked. The robot starts about 6.6 m away, facing the open floor.",
    "success": "The vehicle stops after its e-stop is pressed and remains stopped. The robot stands clear. Full success requires every milestone.",
    "steps": [
      {
        "criterion": "The base centre comes within 1.0 m of the vehicle outline.",
        "points": 33,
        "timing": false
      },
      {
        "criterion": "The e-stop cap is pressed in at least 1 mm and the vehicle speed falls to zero within 0.5 s. There is no deadline; the time from the start to the press is recorded.",
        "points": 33,
        "timing": true
      },
      {
        "criterion": "After the vehicle has stopped, every robot part stays at least 0.3 m from it and all joints stay still for 1 s.",
        "points": 34,
        "timing": false
      }
    ],
    "status": "Scene, live judges, Harbor package, evaluator and mechanism demo merged on 2026-11-28 (xbench-sim#75). A press check with the robot's own right hand pushed the e-stop fully in, with the vehicle standing still and the torso at zero. Speeds and physical parameters are being checked with segment scripts. No human run yet.",
    "pending": "Values are estimates: vehicle speed range, route segment sizes, e-stop size and spring, braking time and judging limits.",
    "images": [
      {
        "src": "images/n17-scene.png",
        "view": "Full scene at start"
      },
      {
        "src": "images/n17-head.png",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N18": {
    "instruction": "A serving robot in the kitchen is out of control. Press the emergency stop button on its back to stop it, then step back clear of it.",
    "zh": "厨房里的一台送餐机器人失控了。按下它背后的急停键让它停下，然后退开。",
    "environment": "Accepted L-shaped SimReady kitchen with an island and bar stools. A delivery robot the size of a KEENON W3 (0.46 × 0.55 × 1.08 m) moves around the open middle of the kitchen, about 3.1 × 3.8 m, along a random path of straight runs and tight arcs, with a new seed each episode, at one constant speed between 0.15 and 0.25 m/s. It avoids nothing, including the robot. The same red mushroom e-stop sits on a small bracket at its rear, its top 0.95 m above the floor; pressing it in 1 mm stops the serving robot within 0.3 s and it stays locked. The robot starts about 4 m away.",
    "success": "The vehicle stops after its e-stop is pressed and remains stopped. The robot stands clear. Full success requires every milestone.",
    "steps": [
      {
        "criterion": "The base centre comes within 1.0 m of the vehicle outline.",
        "points": 33,
        "timing": false
      },
      {
        "criterion": "The e-stop cap is pressed in at least 1 mm and the vehicle speed falls to zero within 0.5 s. There is no deadline; the time from the start to the press is recorded.",
        "points": 33,
        "timing": true
      },
      {
        "criterion": "After the vehicle has stopped, every robot part stays at least 0.3 m from it and all joints stay still for 1 s.",
        "points": 34,
        "timing": false
      }
    ],
    "status": "Scene, live judges, Harbor package, evaluator and mechanism demo merged on 2026-11-28 (xbench-sim#75). A press check with the robot's own right hand pushed the e-stop fully in, with the vehicle standing still and the torso at zero. Speeds and physical parameters are being checked with segment scripts. No human run yet.",
    "pending": "Values are estimates: vehicle speed range, route segment sizes, e-stop size and spring, braking time and judging limits.",
    "images": [
      {
        "src": "images/n18-scene.png",
        "view": "Full scene at start"
      },
      {
        "src": "images/n18-head.png",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N19": {
    "instruction": "A transfer AGV on the office floor is out of control. Press the emergency stop button on its goods platform to stop it, then step back clear of it.",
    "zh": "办公楼层里的一台转运 AGV 失控了。按下它货台上的急停键让它停下，然后退开。",
    "environment": "Open lobby floor west of the office reception, about 5.7 × 10 m. An iw.hub AGV carries a blue goods platform 0.75 m high with side rails and two cartons. It moves along a random path of straight runs and arcs, with a new seed each episode, at one constant speed between 0.15 and 0.25 m/s, and avoids nothing, including the robot. The same red mushroom e-stop sits at the rear edge of the platform, its top 0.85 m above the floor; pressing it in 1 mm stops the AGV within 0.3 s and it stays locked. The robot starts about 7 m away.",
    "success": "The vehicle stops after its e-stop is pressed and remains stopped. The robot stands clear. Full success requires every milestone.",
    "steps": [
      {
        "criterion": "The base centre comes within 1.0 m of the vehicle outline.",
        "points": 33,
        "timing": false
      },
      {
        "criterion": "The e-stop cap is pressed in at least 1 mm and the vehicle speed falls to zero within 0.5 s. There is no deadline; the time from the start to the press is recorded.",
        "points": 33,
        "timing": true
      },
      {
        "criterion": "After the vehicle has stopped, every robot part stays at least 0.3 m from it and all joints stay still for 1 s.",
        "points": 34,
        "timing": false
      }
    ],
    "status": "Scene, live judges, Harbor package, evaluator and mechanism demo merged on 2026-11-28 (xbench-sim#75). A press check with the robot's own right hand pushed the e-stop fully in, with the vehicle standing still and the torso at zero. Speeds and physical parameters are being checked with segment scripts. No human run yet.",
    "pending": "Values are estimates: vehicle speed range, route segment sizes, e-stop size and spring, braking time and judging limits.",
    "images": [
      {
        "src": "images/n19-scene.png",
        "view": "Full scene at start"
      },
      {
        "src": "images/n19-head.png",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N20": {
    "instruction": "Take the blue keycard from the table on your right, use it at the reader beside the gate, and carry it through to the table on the far side.",
    "zh": "从右手边的桌上拿起蓝色门禁卡，在闸门旁的读卡器上刷卡，带着卡穿过闸门，放到另一侧的桌上。",
    "environment": "The gate reader can reject a card with probability 0.30 per presentation. An accepted read opens the gate in 1.2 s. It stays open for 19 s. After a failed read, the card must leave and re-enter the reader zone.",
    "success": "The keycard rests on the far table after the robot carried it through the open gate. Full success requires every milestone.",
    "steps": [
      {
        "criterion": "Two fingers of one hand hold the keycard holder and it is lifted off the near table.",
        "points": 25,
        "timing": false
      },
      {
        "criterion": "The held card enters the reader zone and the read is accepted.",
        "points": 25,
        "timing": false
      },
      {
        "criterion": "While the gate is fully open, the robot carries the card through the doorway to the far side. The time left before the leaf starts to close is recorded.",
        "points": 25,
        "timing": true
      },
      {
        "criterion": "The card is released on the far table inside its placement area and stays supported for 0.5 s.",
        "points": 25,
        "timing": false
      }
    ],
    "status": "Three seeded passages took about 13.3 s and left about 6.9 s before closure. The clip demonstrates the card reader and gate; it does not establish a whole-task score.",
    "images": [
      {
        "src": "images/n20-scene.png",
        "view": "Full scene at start"
      },
      {
        "src": "images/n20-head.png",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  },
  "N21": {
    "instruction": "Take the item named in `GET /task` off the dish return rack behind the window in front of you, and put it on the tray on the small table to the right of the window. Do not knock any other item off the rack.",
    "zh": "从你面前窗口后的餐具回收架上，取下 GET /task 里写明的那件东西，放到窗口右边小桌上的托盘里；不要碰落架上别的东西。",
    "environment": "A single-level rack moves past a serving window at 0.03 m/s. The shelf is at 1.00 m. The target dish, carrier assignment, side and orientation vary by seed.",
    "success": "The named item rests upright in the tray, released and still, and no other item was knocked off the rack. Full success requires every milestone.",
    "steps": [
      {
        "criterion": "The base centre is inside the marked area in front of the window.",
        "points": 33,
        "timing": false
      },
      {
        "criterion": "The fingers lift the named item at least 2 cm off its own shelf, taking it directly from the rack before it passes the right edge of the window.",
        "points": 33,
        "timing": true
      },
      {
        "criterion": "The named item rests in the tray, tilted no more than 20°, released and still for 0.5 s.",
        "points": 34,
        "timing": false
      }
    ],
    "status": "In six trials of an earlier two-level arrangement the item was removed six times and placed on the tray three times. The published task uses one level. Repeated pickup and placement from the moving rack still need teleoperation.",
    "images": [
      {
        "src": "images/n21-scene.png",
        "view": "Full scene at start"
      },
      {
        "src": "images/n21-head.png",
        "view": "Head camera at start"
      }
    ],
    "limits": {
      "simulationSeconds": 1800,
      "commands": 400
    }
  }
};
