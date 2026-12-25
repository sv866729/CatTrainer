// The training content. Each step is [title, what to do, how to tell it went well].
// TRACKS below sets the week each lesson starts. It then stays open until every step is passed.
export const LESSONS = [
  { id: 'trust', name: 'Trust you', why: 'Rusty will not be held until he feels safe near you. This comes before picking him up.',
    steps: [
      ['Just be there', ['Sit on the floor of his room, side-on to him. Do not reach for him.', 'Read or talk softly for 5 to 10 minutes.', 'Let him walk up, sniff and leave whenever he wants.'], 'He eats, plays or naps while you are in the room.'],
      ['Treats near you', ['Put a tiny treat an arm’s length away from you.', 'Each time he eats one, put the next a little closer.', 'Stop after about 5 treats.'], 'He comes right beside you for a treat.'],
      ['Treats from your hand', ['Offer a treat on your flat palm, or a lick of wet food on a spoon.', 'Keep your hand still and low. Let him come to it.'], 'He eats from your hand without snatching and running.'],
      ['First strokes', ['Hold out one finger and let him sniff it.', 'If he rubs on it, stroke his cheek or chin for 2 seconds, then stop.', 'If he leans in for more, do it again. If he leans away, you are done.'], 'He leans into your hand for more.'],
    ], tip: 'Avoid his belly. For most cats a belly rub feels like an attack.' },
  { id: 'name', name: 'Know his name', why: 'Make “Rusty” the best word he hears, then turn it into coming when called.',
    steps: [
      ['Rusty means treat', ['Say “Rusty” once in a happy voice.', 'Give him a tiny treat straight away, even if he did not look.', 'Repeat 5 times, then stop.'], 'He looks at you as soon as you say it.'],
      ['Look at me', ['Wait until he is looking somewhere else.', 'Say “Rusty” once. When he looks, say “Yes!” and treat.'], 'He turns to you nearly every time.'],
      ['Come a few steps', ['Move about 3 feet away and crouch down.', 'Say “Rusty, come!” and hold a treat low.', 'Say “Yes!” when he arrives, then treat.'], 'He comes to you from 3 feet away.'],
      ['Across the room', ['Call him once from the other side of the room.', 'Add a bigger reward, like a game with his wand toy.'], 'He crosses the room when you call once.'],
      ['From another room', ['Have a second person wait with him, or call when he is awake and calm.', 'Call once from the next room, and reward him well when he finds you.'], 'He comes to find you.'],
    ], tip: 'Never use his name to scold him, and never call him for something he dislikes. Go and get him instead.' },
  { id: 'play', name: 'Gentle paws', why: 'Kittens bite and scratch in play. Teach him now that hands are not toys.',
    steps: [
      ['Toys, not hands', ['Play with a wand toy so your hands stay far from his teeth.', 'Drag it away from him like a mouse. Let him catch it often.', 'End with a small snack.'], 'He chases the toy, not your fingers.'],
      ['Teeth stop the game', ['If he bites or scratches you, go still. Do not pull away fast.', 'Quietly end the game for 30 seconds, then offer a toy.', 'Do the same every single time.'], 'He goes back to the toy after a pause.'],
      ['Scratch here', ['Play around his scratching post so his paws land on it.', 'Say “Yes!” and treat whenever he scratches it.', 'If he scratches something else, move him to the post with a toy.'], 'He uses the post by himself.'],
      ['Wind down', ['Play for 10 minutes before bed, slowing down at the end.', 'Give him his last meal, then lights out in his room.'], 'He settles in his room soon after the meal.'],
    ], tip: 'Put wand toys, string, ribbon and hair ties away after play. Swallowed string can kill a cat.' },
  { id: 'kennel', name: 'Love his kennel', why: 'The kennel should be his safe den, never a punishment.',
    steps: [
      ['Door open', ['Tie the door open so it cannot swing onto him.', 'Put soft bedding inside and drop treats in the doorway.', 'Let him go in and out as he likes.'], 'He walks in without worrying.'],
      ['Meals inside', ['Put his bowl just inside the door.', 'Each meal, move it further back.'], 'He eats at the back of the kennel.'],
      ['Door shut for a moment', ['While he eats, close the door.', 'Open it again before he finishes.'], 'He keeps eating with the door shut.'],
      ['Five calm minutes', ['After play, give him a treat inside and close the door.', 'Sit next to him. Start at 1 minute and build up to 5.'], 'He lies down or grooms with the door shut.'],
      ['Up to 30 minutes', ['Close the door when he is tired and has used his litter box.', 'Leave the room for a minute, then longer, up to 30 minutes.', 'Let him out while he is quiet.'], 'He naps in there while you are out of the room.'],
    ], tip: 'At night, keep doing what you do now: his own room with the kennel door open. A kitten this young needs to reach water and the litter box all night.' },
  { id: 'pickup', name: 'Be picked up', why: 'Go in tiny steps, and always put him down before he struggles. That teaches him being held is safe.',
    steps: [
      ['Hands on his sides', ['When he is calm, stroke along both sides.', 'Rest your hands there for 1 second, let go, then treat.'], 'He stays put when your hands rest on him.'],
      ['A tiny lift', ['Put one hand under his chest and one under his bottom.', 'Lift so his weight comes off his feet for 1 second.', 'Set him down gently, then treat.'], 'His body stays loose.'],
      ['Up for 3 seconds', ['Sit on the floor. Lift him a few inches with both hands.', 'Count to 3, put him down, then treat.'], 'He does not push away.'],
      ['Against your chest', ['Bring him in to your chest, with his bottom supported.', 'Hold for 5 to 10 seconds while you talk softly.', 'Put him down while he is still calm.'], 'He rests on you without wriggling.'],
      ['Standing up', ['Pick him up, stand slowly and take a few steps.', 'Lower him all the way to the floor. Never let him jump from your arms.'], 'He is relaxed for 30 seconds.'],
    ], tip: 'Never lift him by the scruff, legs or tail. A swishing tail or flat ears means put him down now. If he cries when touched, see the vet.' },
  { id: 'furniture', name: 'Stay off the furniture', why: 'Cats need to climb. He will leave the couch alone sooner if he has a better place of his own.',
    steps: [
      ['Give him a better spot', ['Put a cat tree or perch near where you sit, ideally by a window.', 'Hide treats and toys on it every day.', 'Keep food off tables and counters.'], 'He climbs his own spot without help.'],
      ['Pay him for being there', ['Whenever you see him on his spot, say “Yes!” and treat.', 'Give him attention there, not on the couch.'], 'He goes there to look for treats.'],
      ['Teach “off”', ['If he gets on the couch, say “Off” once, calmly.', 'Lure him to the floor with a treat or toy.', 'Say “Yes!” when his feet land, then lead him to his spot and treat him there.'], 'He jumps down when he hears “Off”.'],
      ['Settle while you sit', ['Sit on the couch and point him to his spot.', 'Treat him there every minute or so, then less often.'], 'He stays on his spot for 10 minutes.'],
    ], tip: 'Everyone at home needs the same rule. Close the door or cover the couch when you cannot watch. Skip spray bottles and shouting: they teach him to fear you, not the couch.' },
  { id: 'under', name: 'Stay out from under the couch', why: 'Kittens go under couches to feel hidden. Block the gap and give him a better hiding place, and he will stop needing it.',
    before: 'Check for him before anyone sits down, moves the couch or uses a recliner. A kitten underneath can be crushed.',
    steps: [
      ['Block the gap', ['Look under the couch with a flashlight and make sure he is not there.', 'Fill the gap with cut pool noodles, storage boxes or a couch blocker. Leave no hole he can squeeze into or get stuck in.', 'Check for tears in the cloth under the couch, because kittens climb inside.'], 'He cannot get under it. Check that the blocker holds each time.'],
      ['Give him a hideout', ['Put a covered cat bed or a box on its side near the couch.', 'Drop in a treat and something that smells like him.', 'Let him find it. Do not put him inside.'], 'He goes into the hideout by himself.'],
      ['Teach “out”', ['When he is in his hideout, say “Rusty, out!” once in a happy voice.', 'Drag a toy or hold a treat just outside.', 'Say “Yes!” when he comes out, then treat.'], 'He comes out when you say it.'],
      ['Choose the hideout', ['Sit on the couch while he is loose in the room.', 'If he sniffs at the gap, call him to his hideout and treat him there.', 'Praise him whenever he picks the hideout himself.'], 'He goes to the hideout and leaves the couch gap alone.'],
    ], tip: 'If he gets under there, never drag him out or poke at him. Lure him with food or a toy, or wait quietly. If he hides all day or stops eating, call the vet.' },
  { id: 'world', name: 'New people and sounds', why: 'Kittens accept new things most easily while they are very young, so start gently now.',
    steps: [
      ['Quiet house sounds', ['Play a vacuum or doorbell sound very quietly on your phone.', 'Treat while it plays. Stop after a minute.'], 'He ignores the sound.'],
      ['One new person', ['Ask a calm visitor to sit on the floor and ignore him.', 'Let him come over. They can offer a treat on a flat palm.'], 'He walks up to the visitor.'],
      ['One new room', ['Kitten-proof one room and open his door.', 'Let him explore for 10 minutes with a way back to his own room.'], 'He explores with his tail up.'],
      ['Real sounds', ['Run the vacuum two rooms away while someone feeds him treats.', 'Come closer only on another day.'], 'He keeps eating or playing.'],
    ], tip: 'Let him hide if he wants to. Never drag him out to meet someone.' },
  { id: 'claws', name: 'Claw trims', why: 'Short, easy sessions now mean no wrestling later. You only trim the clear, sharp tip.',
    steps: [
      ['Touch his paws', ['When he is sleepy, touch one paw for 1 second, then treat.', 'Do each paw if he stays relaxed.'], 'He does not pull his paw away.'],
      ['Show the claw', ['Hold a paw and gently press the pad and top of one toe.', 'The claw slides out. Let go, then treat.'], 'He lets you see several claws.'],
      ['Meet the clippers', ['Let him sniff cat claw clippers.', 'Snip a piece of dry spaghetti next to him, then treat.'], 'He ignores the snip.'],
      ['Trim one claw', ['Find the pink part inside the claw. That is the quick, and it bleeds and hurts.', 'Cut only the clear hook at the end, well away from the pink.', 'One claw, one treat, done.'], 'He stays calm for one claw.'],
      ['Trim one paw', ['Do as many claws as he allows, up to one paw.', 'Finish the other paws on other days. Remember the thumb claw higher up.'], 'You can do a whole paw calmly.'],
    ], tip: 'Not sure where to cut? Ask the vet to show you at his first visit. Keep styptic powder nearby. If you nick the quick, press it on for a minute or two. Do not declaw: it removes the end of each toe.' },
  { id: 'brush', name: 'Brushing and teeth', why: 'Gets him used to being handled all over, and helps his coat, ears and teeth.',
    steps: [
      ['Meet the brush', ['Let him sniff a soft brush.', 'One stroke along his back, then treat.'], 'He stays for three strokes.'],
      ['One minute brush', ['Brush from head to tail, the way the fur grows.', 'Peek in his ears as you go.'], 'He relaxes for a minute.'],
      ['Touch his lips', ['Stroke his cheek, then lift his lip for 1 second.', 'Treat.'], 'You can see his side teeth.'],
      ['Taste the toothpaste', ['Let him lick cat toothpaste from your finger.', 'Rub a little along the outside of his teeth.'], 'He lets you rub both sides.'],
    ], tip: 'Only use toothpaste made for cats. Human toothpaste can poison him.' },
  { id: 'dogs', name: 'Meet a dog', why: 'Slow meetings, with Rusty always able to get away. This can take weeks or months.',
    before: 'Before you start: ask the vet if his shots are far enough along. Choose a calm, healthy, vaccinated dog that does not chase cats. Never leave them alone together.',
    steps: [
      ['Swap smells', ['Rub a cloth on the dog and put it in Rusty’s room. Give the dog one of his.', 'Put treats near the cloth. Let him choose to sniff it or not.'], 'He ignores the cloth or sniffs it calmly.'],
      ['Meals by a closed door', ['Feed Rusty on one side of a closed door and the dog on the other.', 'Start far from the door and move closer over several days.'], 'Both eat calmly near the door.'],
      ['See each other through a barrier', ['Use a tall fine mesh barrier. A kitten can slip through a normal baby gate.', 'Keep the dog on a leash, across the room, after a walk.', 'Treat both for being calm. Stop after 2 minutes.'], 'He eats or plays with the dog in view.'],
      ['Same room, dog on leash', ['Give Rusty a high perch and an open way out.', 'One person holds the leash while the dog lies down.', 'Let Rusty decide how close to go. Do not hold him.', 'Stop after 5 minutes.'], 'Both are loose and relaxed.'],
      ['Longer visits', ['Drag the leash only after many calm visits. Stay in the room.', 'Build up to 30 minutes.'], 'They can share a room calmly while you watch.'],
    ], tip: 'Go back a step if the dog stares, stiffens, whines or lunges, or if Rusty hisses, puffs up or hides. Separate them whenever you leave.' },
  { id: 'carrier', name: 'Carrier and vet trips', why: 'Rusty has several vet visits coming up. A calm ride makes them easier.',
    before: 'If his kennel is too big to carry, use a small hard carrier for this lesson. If a vet visit comes sooner, just take him. Do not wait for this lesson.',
    steps: [
      ['A place to nap', ['Leave the carrier open in his room with a blanket that smells of him.', 'Drop treats in it each day.'], 'He goes in by himself.'],
      ['Door shut, lift up', ['Close the door while he eats a treat.', 'Lift it with both hands, hold for 5 seconds, set it down, treat.'], 'He stays quiet when lifted.'],
      ['Sit in the car', ['Buckle the carrier in with the engine off for 2 minutes.', 'Next time, turn the engine on.'], 'He settles in the parked car.'],
      ['Short drive', ['Drive around the block with the carrier covered by a light towel.', 'Treat and play when you get home.'], 'He is calm for a 5 minute drive.'],
    ], tip: 'Never let him ride loose in the car.' },
  { id: 'sit', name: 'Trick: sit', why: 'An easy first trick, and a polite way to ask for dinner.',
    steps: [
      ['Follow the treat', ['Hold a treat at his nose.', 'Move it slowly up and back over his head. His bottom will drop.', 'Say “Yes!” the moment he sits, then treat.'], 'He sits by following the treat.'],
      ['Empty hand', ['Make the same move with no treat in your hand.', 'Say “Yes!” and treat from your other hand.'], 'He sits for the hand signal.'],
      ['Add the word', ['Say “Sit”, wait a second, then give the hand signal.', 'Over time, make the signal smaller.'], 'He sits when you say it.'],
      ['Sit for dinner', ['Ask for one sit before you put his bowl down.', 'Try it in other rooms too.'], 'He sits in two different rooms.'],
    ], tip: 'Do not push his bottom down. Five tries is plenty for one session.' },
  { id: 'door', name: 'Don’t run away', why: 'Teach him that waiting by the door pays better than dashing out, and that coming back is always worth it.',
    before: 'Get him a breakaway collar with your phone number, and ask the vet about a microchip. Training lowers the risk of losing him, but no cat is escape-proof.',
    steps: [
      ['A waiting spot', ['Put a mat or perch several feet from the front door.', 'Lure him onto it, say “Yes!” and treat him there.', 'Keep the door closed for now.'], 'He goes to the mat when you walk to the door.'],
      ['Wait while the handle moves', ['Use an inside door, not the front door.', 'Ask him onto the mat and touch the handle. Treat him if he stays.', 'Next, open it an inch and close it again.'], 'He stays on the mat while the door opens an inch.'],
      ['Wait while you go through', ['Still at an inside door, step through, come back and treat him on the mat.', 'If he dashes, calmly bring him back and make it easier.'], 'He waits while you go out and come back.'],
      ['Come away from the door', ['With the front door shut, let him wander near it.', 'Call “Rusty, come!” once from across the room.', 'Give him his very best treat when he comes.'], 'He leaves the door and comes on the first call.'],
    ], tip: 'Do not say hello or goodbye to him at the front door. Greet him at his mat. If he ever gets out, do not chase him: sit low, call softly and shake his treats.' },
  { id: 'bath', name: 'Bath time', why: 'Most cats clean themselves and rarely need a bath. This gets him ready for the day he does.',
    before: 'Only give a real bath if he is dirty, smelly, or the vet asks. Kittens get cold fast, so use a warm room.',
    steps: [
      ['Play in the dry tub', ['Put a towel or rubber mat in a dry sink or tub.', 'Give him treats and toys in there.'], 'He plays in the tub.'],
      ['Hear the water', ['Let him eat treats nearby while a tap runs gently.', 'Do not put him in the water.'], 'He ignores the sound.'],
      ['Damp cloth', ['Wipe his back and paws with a warm, damp cloth.', 'Dry him with a towel, then treat.'], 'He lets you wipe him.'],
      ['Wet paws', ['Fill the tub with 1 inch of lukewarm water, with the mat in.', 'Lower him in for a few seconds, take him out, dry him, treat.'], 'He stands in it without panic.'],
      ['A real, quick bath', ['Do this only when he needs one. Otherwise repeat wet paws.', 'Pour lukewarm water from a cup, neck to tail. Keep his face and ears dry.', 'Use kitten shampoo, rinse it all out, and wrap him in a warm towel.', 'Keep him warm until he is fully dry.'], 'It is over in 5 minutes and he recovers quickly.'],
    ], tip: 'Never use human, baby or dog shampoo. Some dog flea shampoos are deadly to cats. Never put his head under water.' },
  { id: 'five', name: 'Trick: high five', why: 'A crowd pleaser, and good practice for paw handling.',
    steps: [
      ['Paw at your hand', ['Ask him to sit. Hide a treat in your closed fist near his chest.', 'When his paw touches your fist, say “Yes!” and open it.'], 'He taps your fist quickly.'],
      ['Tap an open palm', ['Hold your palm up like a high five, at his chest height.', 'Say “Yes!” when he touches it. Treat from your other hand.'], 'He taps your open palm.'],
      ['Add the words', ['Say “High five”, then show your palm.', 'Slowly raise your palm to his head height.'], 'He does it when you ask.'],
    ], tip: 'Do not grab his paw. Let him do it.' },
  { id: 'leash', name: 'Walks on a leash', why: 'Cats explore more than they march, so a good walk goes where Rusty wants, at his speed. Some cats never enjoy it, and that is fine.',
    before: 'Stay indoors until the vet says his shots are finished and he has flea protection. Use a cat harness that fits a kitten, never a leash on a collar. Recheck the fit every week as he grows.',
    steps: [
      ['Meet the harness', ['Leave the harness by his bowl for a day.', 'Drape it over his back for a second, then treat.'], 'He eats with it lying on him.'],
      ['Wear it indoors', ['Fasten it so one or two fingers fit underneath.', 'Play or feed him right away. Take it off after 2 minutes.', 'Flopping over or walking oddly is normal at first.'], 'He walks and plays normally in it.'],
      ['Leash on, indoors', ['Clip on a light leash and follow him around the house.', 'Keep it loose. Stop and call him instead of pulling.'], 'He strolls with you holding the leash.'],
      ['Sit outside', ['Only once the vet says yes. Carry him out in his carrier to a quiet spot with no dogs.', 'Open the carrier with the leash in your hand. Let him choose to come out.', 'Go home after 5 minutes.'], 'He looks around with a loose body.'],
      ['Short walks', ['Let him lead for 5 to 10 minutes and bring treats.', 'Keep the carrier with you so he has a safe place to hide.', 'Check him for fleas and ticks at home.'], 'He explores calmly and climbs back in the carrier.'],
    ], tip: 'Always carry him through the front door, so he never learns to walk out of it. Never tie him up or leave him outside alone. If he panics, cover him with a towel and take him in.' },
  { id: 'handle', name: 'Vet-style checks', why: 'If he is used to having his ears, mouth and body checked, vet visits and medicine are much easier.',
    steps: [
      ['Look in his ears', ['When he is relaxed, stroke his head and gently fold back one ear.', 'Look for 1 second, let go, then treat. Do the other ear.'], 'He keeps still while you look.'],
      ['Feel him all over', ['Run your hands down his back, sides and each leg.', 'Touch his tail lightly. Treat after each area.', 'You are learning what normal feels like, so you notice lumps or sore spots.'], 'He lets you touch everywhere without turning to bite.'],
      ['Look in his mouth', ['Stroke his cheek, then lift his lip for 1 second and treat.', 'On another day, rest a thumb and finger on either side of his mouth.'], 'He lets you see his teeth.'],
      ['Pretend pill', ['Hide a tiny bit of dry food inside a soft treat and give it to him.', 'Next, touch his chin, raise it slightly and give the treat.'], 'He swallows the treat and wants another.'],
    ], tip: 'Never give him human medicine. Painkillers like Tylenol, Advil and aspirin can kill a cat. If one spot always makes him cry or flinch, call the vet.' },
  { id: 'night', name: 'Calm nights', why: 'Kittens are lively at dawn and dusk. A steady bedtime teaches him to sleep when you do.',
    steps: [
      ['Same bedtime every night', ['Play hard with a wand toy for 10 minutes, then slow down.', 'Give him his last meal and scoop the litter box.', 'Lights out in his room at the same time each night.'], 'He starts grooming or lies down after the meal.'],
      ['Leave him something to do', ['Hide a few bits of his food around his room.', 'Leave out safe toys, like balls too big to swallow. Put string toys away.'], 'You hear less meowing after lights out.'],
      ['Wait for quiet', ['Check first that he has water, a clean litter box and is not hurt or stuck.', 'If he is fine and meowing for attention, wait for a few quiet seconds before you go in.'], 'The meowing gets shorter each night.'],
      ['You decide when it is morning', ['Get up, do one small thing first, then feed him. Do not feed him the moment he meows.', 'Keep breakfast at the same time every day.'], 'He waits quietly for breakfast.'],
    ], tip: 'A few unsettled nights are normal in a new home. Crying that sounds different, or crying in the litter box, means call the vet.' },
  { id: 'alone', name: 'Okay on his own', why: 'Short, calm practice now helps him cope when you go to work or out for the day.',
    steps: [
      ['One minute alone', ['Give him a toy or a few treats in his kitten-safe room.', 'Leave, close the door, and come back in 1 minute. Stay calm and quiet both ways.'], 'He is playing or resting when you come back.'],
      ['Ten minutes alone', ['Play first, so he is tired.', 'Leave for 5 minutes, then 10.'], 'He does not cry for more than a moment.'],
      ['Practice leaving', ['Pick up your keys, put on your shoes, then sit back down.', 'Next, go outside for a few minutes and return.'], 'He ignores your keys.'],
      ['An hour alone', ['Leave him with water, his litter box, a toy and his scratching post.', 'Go out for up to an hour.'], 'He is calm and nothing is damaged.'],
    ], tip: 'At his age, have someone check on him every 4 hours or so. He needs several small meals a day.' },
  { id: 'food', name: 'No begging or stealing food', why: 'Easy to prevent now, and it keeps him away from foods that can poison him.',
    steps: [
      ['He eats in his own place', ['Feed him in the same place at the same times, just before you eat.', 'Never give him food from your plate or the table.'], 'He goes to his place at mealtimes.'],
      ['Wait for the bowl', ['Hold his bowl up. If he climbs or grabs, lift it away calmly.', 'When all four paws are on the floor, say “Yes!” and put it down.'], 'He waits a second with his paws on the floor.'],
      ['Settle while you eat', ['Give him a toy or a few treats on his perch before you sit down.', 'If he begs, do not look, talk or feed. If he jumps up, set him on the floor.', 'Treat him on his perch when he is calm.'], 'He stays off the table for a whole meal.'],
    ], tip: 'Put food away and use a trash can with a lid. If he always seems starving, ask the vet about his food and about worms.' },
];

// The week each lesson starts. Morning lessons need energy; night ones suit a sleepy kitten.
export const TRACKS = {
  am: { name: 1, world: 1, under: 3, furniture: 3, dogs: 5, sit: 6, alone: 8, door: 9, food: 11, five: 12, leash: 13 },
  pm: { trust: 1, play: 1, kennel: 2, pickup: 4, claws: 5, handle: 7, night: 9, carrier: 10, brush: 12, bath: 14 },
};
// Lessons that go better once another one is finished.
export const HELPS = { pickup: 'trust', bath: 'pickup', leash: 'pickup', five: 'sit' };

export const DAILY = [['meals', 'Fed small kitten meals', 'Usually 3 to 4 a day at his age'], ['water', 'Fresh water', 'Kept away from his litter box'], ['litter', 'Scooped the litter box', 'At least once a day'], ['play', 'Two playtimes with a toy', '5 to 10 minutes each'], ['check', 'Quick health check', 'Eating, peeing, pooping, bright eyes'], ['praise', 'Told him “Good boy!”', 'Catch him being calm or gentle, then praise and treat']];

export const REPEATS = [['clawcheck', 'Check his claws', 14, 'Trim the sharp tips if he is ready'], ['brush', 'Brush him', 4, 'Every few days is plenty for short fur'], ['weigh', 'Weigh him', 7, 'He should gain every week. Tell the vet if he loses weight'], ['litterwash', 'Wash the litter box', 7, 'Mild unscented soap and fresh litter'], ['bedding', 'Wash his bedding', 7, 'Kennel and scratching post bed']];

// week = his age in weeks when it is due
export const VET = [
  ['first', 9, 'First vet checkup', 'Book now if he has not been. Bring any shot records and ask about worms, fleas and a FeLV/FIV test.'],
  ['shots1', 9, 'First kitten shots', 'FVRCP (distemper combo), and ask about FeLV (feline leukemia).'],
  ['shots2', 12, 'Second kitten shots', 'Boosters, 3 to 4 weeks after the last ones.'],
  ['rabies', 15, 'Rabies shot', 'Required by law in many places. Your vet knows the local rule.'],
  ['shots3', 16, 'Third kitten shots', 'Boosters continue until he is 16 to 20 weeks old.'],
  ['neuter', 20, 'Neuter and microchip', 'Often done by 5 months. Ask about it at an earlier visit.'],
  ['year', 52, 'One-year checkup', 'Boosters and a yearly exam.'],
];
