---
title: "I Ran My Own AI Readiness Scanner on Nine of My Sites"
description: "I built a scanner that checks whether AI assistants can read and trust a website. Then I pointed it at everything I run. Only one site passed clean, and the scanner had a bug of its own."
pubDate: "Dec 14 2026"
heroImage: "/images/blog-placeholder-3.jpg"
---

A while back I built a free scanner on the Creative Bandit site. You give it a URL and it tells you how ready that site is for AI assistants: can ChatGPT, Claude, Perplexity and Google's AI answers actually crawl it, read it, and figure out who it belongs to?

I'd been pitching that scanner to other people. Last week it occurred to me I had never run it against my own stuff. So I did. Nine sites, one morning, about a minute of scan time total. The results were humbling in a useful way.

## What the scanner checks

Before the numbers, here's what it actually looks at. It samples up to 24 pages from your sitemap and checks seven things:

- **Crawlers.** Does robots.txt or the firewall block the big AI crawlers?
- **JavaScript content.** Is the content in the HTML, or does it only show up after JavaScript runs? A lot of AI crawlers don't run JavaScript.
- **Metadata.** Unique titles and descriptions, alt text on images, preview tags.
- **Structured data.** Is there schema that says who the business is, and does it match what's on the page?
- **llms.txt.** A plain text file that tells language models what the site is and where the good stuff lives.
- **Feeds.** RSS or Atom, which is an easy machine-readable path to your content.
- **Delivery.** Common security headers.

Each finding gets tagged as good, an opportunity, or a gap. A gap is something actually wrong. An opportunity is something you could do better.

## The scorecard

Here's the short version across all nine:

- **9 of 9** let every major AI crawler in.
- **9 of 9** serve their content without needing JavaScript.
- **8 of 9** had no llms.txt. The only one that did was Creative Bandit, which makes sense since that's the site that sells this.
- **5 of 9** came back with a gap. One of those turned out to be the scanner's fault, more on that below.
- **1 of 9** passed clean: Creative Bandit again.

The crawler and JavaScript results were the ones I cared about most, and they were solid across the board. That's mostly a side effect of building everything in Astro. Static HTML first means a bot that never runs a line of JavaScript still sees the whole page. If you're on a single page app that renders everything client side, this is the check I'd worry about.

## The gaps, and what caused them

The interesting part was the gaps, because every one of them had a boring, very human cause.

**Home Power Ready: 25 of 51 sampled images had no alt text.** Almost half. These are product and guide images I added over time and just never went back to describe. Screen readers lose out, and so does any AI trying to understand what's in the picture.

**Yield to Freedom said it was owned by the wrong company.** The Organization schema on the site said "Creative Bandit LLC." I'm pretty sure I copied the schema block from another project to save time and never changed the name. To a person it's invisible. To an AI assistant trying to work out who runs a dividend investing site, it's a straight contradiction.

**Invoice for Trades had a name mismatch too.** The schema calls the business one thing and the homepage title and headline call it something slightly different. Not as bad as naming the wrong company, but it's the same type of problem. If you want an assistant to recommend you by name, pick one name and use it everywhere.

**My own portfolio site reused its homepage title on the blog page.** Yes, the site you're reading this on. The /blog page had the exact same title tag as the homepage. It also only had Person schema on the homepage, and 15 of its images were CSS backgrounds, which no crawler treats as content. So that's getting fixed too.

## The scanner had a bug

The fifth gap was on RecycleOldTech. The scanner said two pages shared the same title, which sounded wrong because each page there has its own.

It was wrong. The sitemap lists the homepage once without a trailing slash, and the scanner treated `recycleoldtech.com` and `recycleoldtech.com/` as two different pages. Same page, sampled twice, flagged as a duplicate title.

That's a real bug in my tool and I wouldn't have found it if I hadn't run it on my own sites. It's getting a fix that normalizes URLs before sampling, plus a test so it stays fixed. Honestly that alone made the exercise worth it. If your audit tool has never been pointed at something you know inside out, you don't really know how much to trust it.

## About llms.txt

I'm going to be straight about this one. llms.txt is a proposed standard, not a settled one. Nobody has proven that the big assistants read it consistently. I flagged it as an opportunity on eight sites, not a gap, because it's cheap to add and costs nothing if it's ignored. A short file that says what the site is and links to the five or six pages that matter most takes maybe 20 minutes per site. I'll add it, but I wouldn't tell anyone it's going to move their traffic.

## What I'm doing about it

Every site got a backlog card for its findings. Rather than doing a separate deploy for every little fix, each site gets one batch: the scan fixes, llms.txt, and whatever dependency upgrades are waiting, all in one pull request. Fewer builds, fewer deploys, and the site gets re-scanned after it ships to confirm the gap is actually closed.

Security headers will go in as report-only first. A strict content security policy that's wrong can break a live site in ways that are annoying to debug, so I'd rather watch the reports for a bit before enforcing anything.

## The takeaway

None of these problems were hard to fix. Every one of them was a shortcut I took months ago and forgot about: a copied schema block, images I meant to describe later, a page template I never customized. That's the whole point of running a scanner. Not because the issues are clever, but because nobody looks at their own sitemap with fresh eyes.

If you want to see how your site does, the scanner is free on the Creative Bandit site. Run it on your own stuff before you run it on anyone else's. I learned that one the fun way.
