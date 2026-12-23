---
title: "My AI Auto-Reply Sent a Customer to Three Dead Recycling Centers"
description: "The auto-reply on RecycleOldTech told a customer that three nearby places would take a TV, printers and computers. None of them would. Here is what went wrong in the prompt and what I changed."
pubDate: "Dec 21 2026"
heroImage: "/images/recycleoldtech_desktop.webp"
---

RecycleOldTech is my directory of e-waste drop-offs. I [wrote about building it](/blog/recycle-old-tech/) last year if you want the background on how the listings got there. The short version is that it helps people find places that take old electronics, all across the US.

Last week it sent a customer on a wild goose chase, and an AI wrote the directions.

## What happened

A visitor wrote in asking where to recycle a 65-inch TV, printers and computers. I'll keep it vague on purpose: a customer in central Massachusetts, nothing more.

An automation answers that kind of question on its own. It runs on Make.com, and the answer comes from a Gemini 3.5 Flash Lite step with Google Maps grounding switched on and no thinking budget. The prompt was short and it sounded reasonable: find 3 spots, verify they are open, and make sure every location accepts the devices.

It came back with three places. All three were wrong.

- One place looked closed. The phone number was dead and so was the website.
- One was a buyback store that only takes computers.
- One was a town transfer station that doesn't take TVs.

The customer wrote back to tell me so. If they hadn't, I would not have known.

## Why it happened

Google Maps knows a lot about a business. It has the name, the address, the phone number, and whether the listing is marked open or closed. What it does not have is a reliable field for what the place accepts. It doesn't know which transfer station takes flat screen TVs.

So my prompt asked the model to verify something it could not see. Then it asked for exactly three results, as if three verified places were always out there. The model did what it was told. It found three places that looked like recycling centers, filled the three slots, and stamped each one as verified because the prompt used that word.

None of that is the model being stupid. A prompt that demands certainty the tools can't provide gets confident nonsense back. "Verified" in that output meant nothing at all. It meant the model had been asked to verify.

## What I changed

The fix shipped on December 18. It was prompt, model and routing changes. No new data source.

**The prompt now splits what Maps can know from what it can't.** Names, addresses, phone numbers and open or closed status come straight from Maps. What a place accepts is different. There is a short list of chain policies I have checked by hand, Best Buy and Staples, and those can be stated as fact. For every other place the answer now says to call and confirm they take the item, and to ask about fees.

**Two words are banned: "verified" and "confirmed".** If the output can't say them, the model can't lean on them.

**Fewer than three answers is fine.** The prompt no longer asks for three. Two real answers are better than three where one is invented.

**The model moved off Lite, with a small thinking budget.** The old step ran Flash Lite with thinking switched off, which is the cheapest way to get a fast, confident answer. It now runs on a bigger model and gets a little room to think before it writes.

**The first line of the output is now CONFIDENCE: OK or CONFIDENCE: REVIEW.** A router in Make auto-sends only the OK answers. Anything marked REVIEW goes to drafts for a person to look at first.

One Make gotcha while I was in there, in case you hit the same thing. I wanted to blank out part of a string with the replace() function and typed `emptystring` into the slot. Make inserted the literal word "emptystring" into the text. Leave the slot blank instead.

## The bigger problem

I'll be honest about the size of this. The auto-reply is the small version.

The directory itself has 17,097 listings. Almost all of them came from Google Maps and Places data, and I have checked only a handful of them by hand. That means the whole directory has the same blind spot the prompt had. It knows where places are. For most of them, what they take is simply unknown.

So there is a data audit planned for January and February 2027. The plan:

- Start with chains, because one checked policy covers a lot of stores.
- Use the free e-waste registries that states publish as a second source.
- Have a cheap open model read each location's website and pull out accepted devices and fees. It has to quote the source word for word, so I can check every claim against the page.
- Test it on a held-out set of listings first. It needs at least 95% precision on the risky fields before any of it goes live.
- Hide listings that turn out to be closed rather than delete them, so nothing is lost if the check was wrong.

That is a couple of months of work, not an afternoon. I would rather do it slowly and be right.

## The takeaway

Language models fill gaps confidently when a prompt asks for certainty the tools can't give. Mine was asked to verify what places accept, using a tool that can't see what places accept, and it invented a confident answer rather than say it didn't know.

The fix isn't a better model. It's designing for "I don't know":

1. Tell the model exactly what the tools can and can't see.
2. Let it return fewer answers than you asked for.
3. Route anything it isn't sure about to a human.

If you have an AI answering customers on autopilot, ask what it's being asked to prove, and whether it can actually see that. If the honest answer is no, then somewhere a customer is driving to a closed recycling center, and you'll find out the way I did.

If you're that customer in central Massachusetts: sorry, and thank you for writing back.
