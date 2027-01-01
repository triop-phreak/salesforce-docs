---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eb06149ca00df8ddeffdaac9a31289bc21fefeb81be9929e55baced2ec61527
title: Skip the Wait When Sending Emails to Contact and Lead Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mktg_list_sends.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_list_sends.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25f8f219941b77345f622bd58b54e19f7b445f48d6762266dcde4dd00b42abad
description: Send promotional, transactional, or relational emails to your Contact and Lead lists without the extra processing step it used to require. Previously, sending emails from lists required creating a Data 360 segment, which introduced delays and occasional failed sends. The redesigned List Sends experience also brings the initial message configuration and audience selection steps into a single page. Design your message without clicking through separate pages or losing your place.
products:
  - Cross Cloud
release: "264"
---
# Skip the Wait When Sending Emails to Contact and Lead Lists

Send promotional, transactional, or relational emails to your Contact and Lead lists without the extra processing step it used to require. Previously, sending emails from lists required creating a Data 360 segment, which introduced delays and occasional failed sends. The redesigned List Sends experience also brings the initial message configuration and audience selection steps into a single page. Design your message without clicking through separate pages or losing your place.

**Where:** This change applies to Salesforce Enterprise and Unlimited editions with:

- Marketing Cloud Next Growth and Advanced editions with the Salesforce Foundations add-on
- Marketing Cloud Account Engagement Growth, Plus, Advanced, or Premium editions with the Salesforce Foundations add-on
- Any Marketing Cloud Engagement+ edition with the Salesforce Foundations add-on

**When:** This feature is available starting mid-August.

**Why:** With the redesigned List Sends experience, you can:

- Skip segment creation entirely with Actionable Lists, which process your audience directly from your Contact or Lead list instead of requiring a Data 360 segment.
- Get emails out faster on time-sensitive campaigns. List-based sends no longer require segment processing, which can delay delivery or cause failed sends.
- Configure your message on one page instead of clicking through separate modal pages. Audience, message type, and save location are all visible together, so it's easy to see what's done and what's left.

**How:** From the Marketing app, access Leads or Contacts and apply a filter to select your intended recipients. Click **Send Email** to start the workflow.

![The single-page experience for defining the message type, audience, and save location of an email defined from a list view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_264_mktg_list_sends.png)

In Free Suite, emails go out immediately. Starter Suite, Pro Suite, Foundations, and Marketing Cloud editions add the option to schedule sends for later.

In Free Suite, Starter Suite, Pro Suite, and Foundations, access List Sends from Marketing Home. In Marketing Cloud editions, access List Sends from the Contacts or Leads list view.