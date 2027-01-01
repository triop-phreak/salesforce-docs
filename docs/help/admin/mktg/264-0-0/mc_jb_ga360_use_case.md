---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8687438cf8f6b5ca269434cd6c6366a0089915795452273aa140bbd06a570bf2
title: Google Analytics Use Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_ga360_use_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_ga360_use_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bc21ce830b8d9849483aa5980b6545e6608b00740a7ba8338ff38dc0bf204af
description: An NTO marketer wants to compel past purchasers to review the item or service they purchased. The marketer uses Journey Builder to create a journey in Marketing Cloud Engagement, which uses data from their company’s Google Analytics (GA) account.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Google Analytics Use Case

An NTO marketer wants to compel past purchasers to review the item or service they purchased. The marketer uses Journey Builder to create a journey in Marketing Cloud Engagement, which uses data from their company’s Google Analytics (GA) account.

## NTO Creates a Potential Reviewers Journey

To encourage reviews, an NTO marketer creates a journey that admits customers from the GA audience and creates a segment of customers who made a purchase without leaving a review. The marketer names this segment Potential Reviewers. To admit customers to this journey, the marketer sets up the GA entry source to admit members of the Potential Reviewers audience.

In Journey Builder, the marketer drags the GA entry source tile into the journey. After clicking the activity to access the configuration, the marketer clicks **Select an Audience** and chooses the Potential Reviewers audience.

NTO wants to exclude customers who left a review after being added to the Potential Reviewers audience, but before journey activation. So after choosing the Potential Reviewers audience, the marketer creates a filter using an attribute called Reviews. The marketer configures the filter so that audience members enter the journey when the attribute value is null. The marketer adds another line, drags the Reviews and ReviewDate attributes into it, and configures the filter so that Reviews is null and ReviewDate is less than today.

The marketer finishes configuring the entry source. When the journey is activated, members of the Potential Reviewers audience that meet filter criteria are admitted to the journey.