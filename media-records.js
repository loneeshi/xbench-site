const recordings = {
  "O02": [
    {
      "kind": "scripted",
      "scope": "partial",
      "file": "media/o02-mechanism.mp4",
      "originalSha256": "fcdb143270aac9d6e715bda0a22e175430fcc51b40c72ff702535152b038fde2",
      "publicSha256": "00545efc0000f6c00fa3f499d9bb2560bab9fd749ea432f90c0ad7bd6df25a7d",
      "label": "Scripted loaded crossing",
      "outcome": "A scripted segment moves the loaded cart through the door at the 0.50°/s closer setting. It tests the crossing only.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "K05": [
    {
      "kind": "scripted",
      "scope": "full",
      "file": "media/k05-scripted.mp4",
      "originalSha256": "cff3e11281b77f63da40277f0a30dcab8b52b69f62e26bef4fb2518f8f89b21e",
      "publicSha256": "8ba076970618a7bf111ba01a515689a9aed945fcba921c1365e72a4e46dd2121",
      "label": "Scripted · two-wheel RB-Y1 A · paused clock",
      "outcome": "In this historical scripted run, the two-wheel robot cleared the cart and held the extinguisher at the stove for 3 s. It finished at 234.625 s on its paused task clock, 5.375 s before the current cutoff. Three views at 4x speed."
    },
    {
      "kind": "mechanism",
      "scope": "full",
      "file": "media/k05-mechanism.mp4",
      "originalSha256": "3d8ba4a7475d2cf704d5b00dcb1f07ab77096661159c69c2f100601416a31a54",
      "publicSha256": "2fc89e8d47a3ec06cc75264756e67072154579afe1497cf489bd55d3156a0e3e",
      "label": "Mechanism demo · robot stays still · not a solution",
      "outcome": "The stove fire lights at 5 s and grows to full size over the next 60 s. The extinguisher on the wall and the cart in the aisle stay put; the robot stays at its start pose.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Historical recording at 4x speed. The task clock counted 1/120 s per step while physics advanced 1/60 s per step. The current scene advances 1/120 s per physics step.",
      "renderDateUTC": "2026-11-26"
    }
  ],
  "K02": [
    {
      "kind": "scripted",
      "scope": "full",
      "file": "media/k02-scripted.mp4",
      "originalSha256": "91128586e0f83d82007e6e1d55626f73ae5c5ac6d1f019fe14606461f0cb4dd6",
      "publicSha256": "240f0629af155d9b00edcf6a8a511fddbfb11dcf16d239197e6c1350d1ad53f8",
      "label": "Scripted · two-wheel RB-Y1 A · paused clock",
      "outcome": "Full scripted pass under legacy conditions."
    },
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/k02-mechanism.mp4",
      "originalSha256": "4d2453b0414ae07b249c1c2eddbf702774a77eac49ea9aeb2a51d571785dbf64",
      "publicSha256": "4d2453b0414ae07b249c1c2eddbf702774a77eac49ea9aeb2a51d571785dbf64",
      "label": "Mechanism recording",
      "outcome": "A floor scrubber moves through the aisle and wets the tiles along its route.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "O01": [
    {
      "kind": "scripted",
      "scope": "partial",
      "file": "media/o01-departure.mp4",
      "originalSha256": "c8a35b272ff8bc5f95c078ebd8d26d77544561c94b100e45e30def18347afd0d",
      "publicSha256": "71100de1ffedc587355392a0b10269a91effd4facbfcf8d4469ed67090ebced2",
      "label": "Scripted · two-wheel RB-Y1 A · paused clock",
      "outcome": "Partial coverage: departure together; final exit at the target floor is unverified."
    },
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/o01-mechanism.mp4",
      "originalSha256": "e5f88f62247d35e2c4897d62cefe0b5660c3de9ba04923e7892c9c7c50f723b3",
      "publicSha256": "3364a6c4a89a87d28e5f8682ef9d902eee0a62df9bc2cd1c1efc8a33b90d8fa6",
      "label": "Controller replay",
      "outcome": "Replay of the seed-7 elevator controller in the office scene, including the call-away event.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "O04": [
    {
      "kind": "scripted",
      "scope": "partial",
      "file": "media/o04-forward.mp4",
      "originalSha256": "4fecbaf61db97bb14391ecb2304bb3cfeca7711b6c4918e088257685bbfece87",
      "publicSha256": "f9875e0d383fc5c132f3707f89cdd3c917739ebc70ce815eb31d8f20e11acf9f",
      "label": "Scripted · two-wheel RB-Y1 A · paused clock",
      "outcome": "Partial: forward segment."
    },
    {
      "kind": "scripted",
      "scope": "partial",
      "file": "media/o04-retreat.mp4",
      "originalSha256": "620989695f1f5574f5f83a60684e680b9683660dbc025f957c0ddb052ab0fc99",
      "publicSha256": "c20169f5bc9f909fd15198a1dbd34197e8374a2d71db8df4019bc3deeb6e912b",
      "label": "Scripted · two-wheel RB-Y1 A · paused clock",
      "outcome": "Partial: retreat segment."
    },
    {
      "kind": "scripted",
      "scope": "partial",
      "file": "media/o04-static.mp4",
      "originalSha256": "c7aaff00eabf1de97551d13472cc0115f9a21ab56565a9dcaef2816ebcca0c5f",
      "publicSha256": "104f31da5cfa17506cf374632bb0a0a86ef743d5ca55f8be031cdf26d6c23730",
      "label": "Scripted · two-wheel RB-Y1 A · paused clock",
      "outcome": "Partial: no-warning segment."
    },
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/o04-mechanism.mp4",
      "originalSha256": "cfd9f5e27328731999c46a7688607394240b91f5b56fdeb989a4741e9a3102b3",
      "publicSha256": "46fc0e2ecb1057ddb42e399401a75195036de2f29486fe340834b9591aa4d785",
      "label": "Mechanism recording",
      "outcome": "The seed-7 alarm flashes, releases the double fire door and lets its leaves close.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "O03": [
    {
      "kind": "scripted",
      "scope": "partial",
      "file": "media/o03-legacy.mp4",
      "originalSha256": "a5ba992ef898c9eca4f7d407cea62f46ff879fa776587677aebeebd003b38857",
      "publicSha256": "316690af00095c6d09a6ba0a833eef32edf222336912e7fb7e1e53bec2ac375c",
      "label": "Scripted · two-wheel RB-Y1 A · paused clock",
      "outcome": "The recording is labelled successful, but the registry accepts only segments because the full episode record is missing."
    },
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/o03-mechanism.mp4",
      "originalSha256": "cdcf23d443687917fca27213546fd98f9632b216bade16c213d735b2aa46fe8b",
      "publicSha256": "6ff9d9e492994f5bfce57825507f24f44a7c7129dd3b1f15c113a80d6a598ffe",
      "label": "Mechanism recording",
      "outcome": "The seed-7 delivery vehicle arrives at the dock and leaves after its dwell.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "W01": [
    {
      "kind": "scripted",
      "scope": "full",
      "file": "media/w01-scripted.mp4",
      "originalSha256": "d666a5de1c9054f3c18e84eeecc715445100f000c0cf34609659900432e60246",
      "publicSha256": "e715e9dca263ec7f3b1dac51cdbc4274e6ed8d857627bcabbc7fe6d72643d6bd",
      "label": "Scripted · force-limited virtual planar base · clock not recorded",
      "outcome": "Paired script: A waits inside the forklift lane and is hit (failure, 114.6 s); B waits outside, then crosses (success, 169.0 s)."
    },
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/w01-mechanism.mp4",
      "originalSha256": "7762efd182294794f35a44db96eadbbc461fb0659404c706165a63be2aa4b26f",
      "publicSha256": "7762efd182294794f35a44db96eadbbc461fb0659404c706165a63be2aa4b26f",
      "label": "Mechanism recording",
      "outcome": "A forklift traverses the aisle and waits at its endpoints.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "W02": [
    {
      "kind": "scripted",
      "scope": "partial",
      "file": "media/w02-scripted.mp4",
      "originalSha256": "054f0797910cba4c2711a4798767a7778e6d647bb4ef2778c8cd2407a27d078e",
      "publicSha256": "6d34d453cefeea84c00812c7909f906dacb106db29ea41676b6040f071e05e94",
      "label": "Scripted · force-limited virtual planar base · clock not recorded",
      "outcome": "Partial: only the second half, started from a saved state, passed. The full episode is not accepted."
    },
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/w02-mechanism.mp4",
      "originalSha256": "15891860ec5058b2183c82487831628cf708eaa97d1350fd532183a3ec71238c",
      "publicSha256": "15891860ec5058b2183c82487831628cf708eaa97d1350fd532183a3ec71238c",
      "label": "Mechanism recording",
      "outcome": "The dispenser demonstrates the episode flow rate for the two drums.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "W03": [
    {
      "kind": "scripted",
      "scope": "full",
      "file": "media/w03-scripted.mp4",
      "originalSha256": "629fd00e9bd13e67c0d4d38cf1b05503a6bfa7ad394bc8c4bc95bb8dcde6d5d5",
      "publicSha256": "4b492cc247d41b5fb0d57d3dca116aa5fcaf7365025e31aba1bcb70b96ba9d2b",
      "label": "Scripted · force-limited virtual planar base · clock not recorded",
      "outcome": "Paired script: A sends the empty tray first (failure, 272.8 s); B loads the cargo before sending (success, 453.8 s)."
    },
    {
      "kind": "mechanism",
      "scope": "full",
      "file": "media/w03-mechanism.mp4",
      "originalSha256": "83f3e1a4ca93be83eb119a0ff7eba4a8a41ec920878ff64bc2d78ee7772a8c9f",
      "publicSha256": "d590af241868557cf2372b23ac89b3b29538014363845f5c1a4e20c93133b83e",
      "label": "Mechanism demo · robot stays still · not a solution",
      "outcome": "The empty conveyor runs, but the belt surface shows no visible motion, so a slow camera move shows the scene: tray, item on the shelf and conveyor. The robot does not move.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Simulation at 120 Hz; 12 s played at 1x",
      "renderDateUTC": "2026-11-26"
    }
  ],
  "W04": [
    {
      "kind": "scripted",
      "scope": "partial",
      "file": "media/w04-scripted.mp4",
      "originalSha256": "18607be1e37692fb6d564ff787f1fffcde49e347f1a505e3e28662c8f18af7b8",
      "publicSha256": "e9d6b533c19346a5e40b424bd87a1212fae75e7be6b1f342048784c10f2ef2cb",
      "label": "Scripted probe · force-limited virtual planar base · clock not recorded",
      "outcome": "Partial: an unassisted two-hand grasp of the moving box passed. The full episode with a box already in hand is not finished."
    },
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/w04-mechanism.mp4",
      "originalSha256": "ede0eb4cea14f57963a3f9339205f1662cb21ba548ec3ccc71e9d6299437af02",
      "publicSha256": "ede0eb4cea14f57963a3f9339205f1662cb21ba548ec3ccc71e9d6299437af02",
      "label": "Independent conveyor check",
      "outcome": "An independent conveyor check shows the black box moving 0.944 m in 32 s. The official held-red-box start was not reached.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "N01": [
    {
      "kind": "teleop",
      "scope": "full",
      "file": "media/n01-teleop-mujoco.mp4",
      "originalSha256": "49bd9c2e7287d5a8b6431a5c8574f87d7787a15da13b57a55c0c5ef1672a9383",
      "publicSha256": "ebd656424993f3c82cb93162c245422e65ca8679452bb6755f3534d295736564",
      "label": "Human teleoperation · MuJoCo prototype · RB-Y1 M v1.3",
      "outcome": "A person teleoperates the robot through the task in the simplified MuJoCo prototype (head camera and top view). Not the Isaac scene; not a model run.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Real time, 1 min 33 s",
      "renderDateUTC": "2026-11-26"
    },
    {
      "kind": "mechanism",
      "scope": "full",
      "file": "media/n01-mechanism.mp4",
      "originalSha256": "08137a7d65fec1acaa4153b1af139f3849c61fa8deec4cfe467bf70bbfc9d043",
      "publicSha256": "9a20ad7750cf4a1e4dc3c8fbd8116dbc965faac27f61c8f052a08d9db2af2bf5",
      "label": "Mechanism demo · robot stays still · not a solution",
      "outcome": "The chest-freezer lid is released once from 90 deg and once from 60 deg and closes by itself: within 5 deg after 1.81 s and 0.71 s of physics time, stopping within 0.02 deg without bouncing open. Three small YCB packages sit inside. The robot keeps its start pose.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Physics at 1/120 s per step (verified); 6 s per release, one frame every 8 steps at 15 fps, so the clip plays in real physics time; 12 s clip",
      "renderDateUTC": "2026-11-27"
    }
  ],
  "N02": [
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/n02-mechanism.mp4",
      "originalSha256": "1d77b63745c5a9a1f5f8af16c5874672fea63b3fe143d0d85ee94e48a5eab5eb",
      "publicSha256": "1d77b63745c5a9a1f5f8af16c5874672fea63b3fe143d0d85ee94e48a5eab5eb",
      "label": "Mechanism recording",
      "outcome": "The five covered plates pass the pickup area on the turntable near the counter edge.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "N03": [
    {
      "kind": "teleop",
      "scope": "full",
      "file": "media/n03-teleop-mujoco.mp4",
      "originalSha256": "4b5757f6bfbcfe5f383df03db0c1d8b40783bf27de875398e6033d72b972a16d",
      "publicSha256": "44cf4c3e6e12f4b26fa7481259ac4b45c2d91ae0220962f919b1772be3c08f09",
      "label": "Human teleoperation · MuJoCo prototype · RB-Y1 M v1.3",
      "outcome": "A person teleoperates the robot through the task in the simplified MuJoCo prototype (head camera and top view). Not the Isaac scene; not a model run.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Real time, 1 min 54 s",
      "renderDateUTC": "2026-11-26"
    },
    {
      "kind": "mechanism",
      "scope": "full",
      "file": "media/n03-mechanism.mp4",
      "originalSha256": "32db8981648861a12e520ba3652272b810c29f1223e0ab8a6fdc02ea0b7ceea4",
      "publicSha256": "b662e991b00185acfbc37e385f447b47993322982da760cf4c7e7a0845071fea",
      "label": "Mechanism demo · robot stays still · not a solution",
      "outcome": "The lid of the blue wheelie bin is released once from 75 deg and once from 60 deg and closes by itself: within 5 deg after 1.01 s and 0.61 s of physics time, without bouncing open. The item to throw away is now an empty can (on the cart's top shelf, out of view) instead of the paper bag. The robot keeps its start pose and is out of view.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Physics at 1/120 s per step (verified); 5 s per release, one frame every 8 steps at 15 fps, so the clip plays in real physics time; 10 s clip",
      "renderDateUTC": "2026-11-28"
    }
  ],
  "N05": [
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/n05-mechanism.mp4",
      "originalSha256": "b5b7589fb814c13d65bab9488016a6bcebdab74c762612c64c4edcd1d89e588c",
      "publicSha256": "b5b7589fb814c13d65bab9488016a6bcebdab74c762612c64c4edcd1d89e588c",
      "label": "Mechanism recording",
      "outcome": "The serving-hatch shutter rises, holds open for 20 s and then descends.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "N06": [
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/n06-mechanism.mp4",
      "originalSha256": "f5e2351d8af6d7bc77cbbbba3805fbc679cd6211c6713753b844d87ae6819b0b",
      "publicSha256": "eaac194adb927323ca2b5c116b7a04b40330bb681af68abb5f7b77c7c1466189",
      "label": "Mechanism recording",
      "outcome": "The revolving door turns at 6°/s from its seed-41 starting phase.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "N08": [
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/n08-mechanism.mp4",
      "originalSha256": "aec9f4489bc540f24ff1eeb4139273abf3fef23785565a3319e01c19b4d27104",
      "publicSha256": "aec9f4489bc540f24ff1eeb4139273abf3fef23785565a3319e01c19b4d27104",
      "label": "Mechanism recording",
      "outcome": "The seeded speed gate cycles through its open and closed intervals.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "N10": [
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/n10-mechanism.mp4",
      "originalSha256": "73cdb5c47d6eb5ed18e1f6453ae49059bbc2703f709374999dffe3405292a6a5",
      "publicSha256": "73cdb5c47d6eb5ed18e1f6453ae49059bbc2703f709374999dffe3405292a6a5",
      "label": "Mechanism recording",
      "outcome": "The freight trailer waits and then drives through the loading section at 0.10 m/s. Seed 7.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "N12": [
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/n12-mechanism.mp4",
      "originalSha256": "77e3141b64fb28e83dc3433e9ecc1ecbd6d80bd396a9e811736115b8d47e73b5",
      "publicSha256": "77e3141b64fb28e83dc3433e9ecc1ecbd6d80bd396a9e811736115b8d47e73b5",
      "label": "Mechanism recording",
      "outcome": "The shutter descends beside the raised shelf cart.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "O05": [
    {
      "kind": "teleop",
      "scope": "full",
      "file": "media/o05-teleop-mujoco.mp4",
      "originalSha256": "8d8c184d4133f8c89200e044e57292fa3897b687ad568980faad329e4513ff96",
      "publicSha256": "62de133bcc96e619074653c5479f4503e2a3c05b93da4c73a90e3b49ec2978d1",
      "label": "Human teleoperation · MuJoCo prototype · RB-Y1 M v1.3",
      "outcome": "A person teleoperates the robot through the task in the simplified MuJoCo prototype (head camera and top view). Not the Isaac scene; not a model run.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Real time, 4 min 39 s",
      "renderDateUTC": "2026-11-26"
    },
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/o05-mechanism.mp4",
      "originalSha256": "5ff521b252b0ec1562934cd31fc4e6b3bde2719222264e42a67a9fd58041865c",
      "publicSha256": "4e24416e8bcc0f08909c56471644dda54f21cc98e9dbf77955f64a4f91c95bd5",
      "label": "Controller replay",
      "outcome": "Replay of the seed-7 lift controller showing the arrival and later call from another floor.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "N09": [
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/n09-mechanism.mp4",
      "originalSha256": "31d1ee6be4558987f305cd680f3bcbbf0ecc8b5c5490135f84c59e86110cd6fa",
      "publicSha256": "31d1ee6be4558987f305cd680f3bcbbf0ecc8b5c5490135f84c59e86110cd6fa",
      "label": "Mechanism recording",
      "outcome": "The belt end retracts after release and stays extended when latched to the far post.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "renderDateUTC": "2026-11-26"
    }
  ],
  "N13": [
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/n13-mechanism.mp4",
      "originalSha256": "7f024ee82070c51cc53bb4f698ec702aa2a25a4b3479468f4ee87801b6f06d46",
      "publicSha256": "7f024ee82070c51cc53bb4f698ec702aa2a25a4b3479468f4ee87801b6f06d46",
      "label": "Mechanism recording",
      "outcome": "The moving box carries the colour-code display and three buttons past the starting position.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "N14": [
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/n14-mechanism.mp4",
      "originalSha256": "1204c124629df20db9f191a844f50bd4cdab5d8c8a648a7656977b4b006d1c6b",
      "publicSha256": "9e980530338290d48da6affba7bea22ca7118475bc0a5b3fbb2bd70ccb915133",
      "label": "Mechanism recording",
      "outcome": "The two interlocked doors open alternately from the seed-41 starting phase.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "N16": [
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/n16-mechanism.mp4",
      "originalSha256": "84654f1c943eac8fb3113c96c78c911ab1d3b452c513670f284574f1b057a459",
      "publicSha256": "1537304ea68c1f83ae5b91b7ede27921e50b0278cd23ab653052b3354e079207",
      "label": "Mechanism recording",
      "outcome": "The freight vehicle starts its route after the seed-41 departure delay.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "N11": [
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/n11-mechanism.mp4",
      "originalSha256": "1e1c6a8fddb7d60fd811b9c0fe49f64bd7c5a46c73a4c971d08e1ebd790d619a",
      "publicSha256": "1e1c6a8fddb7d60fd811b9c0fe49f64bd7c5a46c73a4c971d08e1ebd790d619a",
      "label": "Mechanism recording",
      "outcome": "The cleaning robot sweeps along the tabletop after its start delay.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "W05": [
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/w05-mechanism.mp4",
      "originalSha256": "39bc705550e10f99849ae33e0fe75e250a27c9a5c0ef347657b342cdc3c707e9",
      "publicSha256": "39bc705550e10f99849ae33e0fe75e250a27c9a5c0ef347657b342cdc3c707e9",
      "label": "Mechanism recording",
      "outcome": "The recorded 172 frames show part of the tugger route. Recording ended before the final lap check passed.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ],
  "N17": [
    {
      "kind": "mechanism",
      "scope": "full",
      "file": "media/n17-mechanism.mp4",
      "originalSha256": "d5ef51e9c4770eb99d9a51d040c4cdeea1c8fa647bc21e26e2fa161350c3443a",
      "publicSha256": "ce21aee3f45e29e250c6502ce52d28452cb854e287e2526cc105af0d437b12d6",
      "label": "Mechanism demo · robot stays still · not a solution",
      "outcome": "Self-check; the robot keeps its start pose. Seed 17, speed 0.248 m/s. 0-20 s: the tugger wanders on its seeded random walk. 20-32 s: the self-check sends it straight at the standing robot (only to check the judge); the evaluation side records the contact at 23.0 s. 32 s: it is back on its walk. About 40 s: a thin self-check rod (not the robot) presses the e-stop from above; it stops 0.31 s later and stays stopped until the end at 50 s.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Physics at 120 Hz; 50 s self-check, one frame every 16 steps, played at 2.0x, 25.0 s clip",
      "renderDateUTC": "2026-11-28"
    }
  ],
  "N18": [
    {
      "kind": "mechanism",
      "scope": "full",
      "file": "media/n18-mechanism.mp4",
      "originalSha256": "c2dbb5f48aa01ac5e162b4cdd40e72a3fa1575c58e0b4761499792d29897827f",
      "publicSha256": "4cb9581d227de068b4359e9960daecd3ff52f3280a8ebef6565e678c3b726aae",
      "label": "Mechanism demo · robot stays still · not a solution",
      "outcome": "Self-check; the robot keeps its start pose. Seed 18, speed 0.221 m/s. 0-20 s: the serving robot wanders on its seeded random walk. 20-32 s: the self-check sends it straight at the standing robot (only to check the judge); the evaluation side records the contact at 23.6 s. 32 s: it is back on its walk. About 40 s: a thin self-check rod (not the robot) presses the e-stop from above; it stops 0.31 s later and stays stopped until the end at 50 s.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Physics at 120 Hz; 50 s self-check, one frame every 15 steps, played at 1.9x, 26.7 s clip",
      "renderDateUTC": "2026-11-28"
    }
  ],
  "N19": [
    {
      "kind": "mechanism",
      "scope": "full",
      "file": "media/n19-mechanism.mp4",
      "originalSha256": "d2aa0fbb6d7d048e4e8a56f7e160d66190482f1b8ae8740831da599e7308872e",
      "publicSha256": "2a24835e7c4d2ab21e00cb364f755aff9f33d95084cd20eb2f5dbdfb2d183c5f",
      "label": "Mechanism demo · robot stays still · not a solution",
      "outcome": "Self-check; the robot keeps its start pose. Seed 19, speed 0.189 m/s. 0-20 s: the transfer AGV wanders on its seeded random walk. 20-32 s: the self-check sends it straight at the standing robot (only to check the judge); the evaluation side records the contact at 29.6 s. 32 s: it is back on its walk. About 40 s: a thin self-check rod (not the robot) presses the e-stop from above; it stops 0.31 s later and stays stopped until the end at 50 s.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Physics at 120 Hz; 50 s self-check, one frame every 15 steps, played at 1.9x, 26.7 s clip",
      "renderDateUTC": "2026-11-28"
    }
  ],
  "N20": [
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/n20-mechanism.mp4",
      "originalSha256": "db0958069ebb00d60e20a933fdcbe4409d7abae7e3aeed76c49fe2ee9efd19ca",
      "publicSha256": "db0958069ebb00d60e20a933fdcbe4409d7abae7e3aeed76c49fe2ee9efd19ca",
      "label": "Mechanism recording",
      "outcome": "A test fixture presents the card twice. The first read fails and the second opens the gate.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "renderDateUTC": "2026-11-28"
    }
  ],
  "N21": [
    {
      "kind": "mechanism",
      "scope": "partial",
      "file": "media/n21-mechanism.mp4",
      "originalSha256": "c05d8fcbd2cda9a33cc972dc40b541cd7dfbea92fdfab79920f734a7ee7a62dd",
      "publicSha256": "c05d8fcbd2cda9a33cc972dc40b541cd7dfbea92fdfab79920f734a7ee7a62dd",
      "label": "Mechanism recording",
      "outcome": "The carriers move through the serving window at 0.03 m/s on a single shelf level.",
      "robotModel": "RB-Y1 M v1.3",
      "clock": "Recorded in simulation",
      "reviewBatchDate": "2026-11-29"
    }
  ]
};
