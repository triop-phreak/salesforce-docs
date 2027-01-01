---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfcda7767003beace30f000731894642c4532347fdb2b924b9b315dcb1998e96
title: Skip the Wait When Sending Emails to Contact and Lead Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_mktg_list_sends.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_list_sends.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1a6fdf967767d6d2c5560475227eea761150409a6f617d27d95a39ee058b6c7
description: Send promotional, transactional, or relational emails to your Contact and Lead lists without the extra processing step it used to require. Previously, sending emails from lists required creating a Data 360 segment, which introduced delays and occasional failed sends. The redesigned List Sends experience also brings the initial message configuration and audience selection steps into a single page. Design your message without clicking through separate pages or losing your place.
products:
  - Cross Cloud
release: "262"
---
# Skip the Wait When Sending Emails to Contact and Lead Lists

Send promotional, transactional, or relational emails to your Contact and Lead lists without the extra processing step it used to require. Previously, sending emails from lists required creating a Data 360 segment, which introduced delays and occasional failed sends. The redesigned List Sends experience also brings the initial message configuration and audience selection steps into a single page. Design your message without clicking through separate pages or losing your place.

**Where:** This change applies to Lightning Experience in Free Suite, Starter Suite, Pro Suite, Foundations, Marketing Cloud Growth, and Marketing Cloud Advanced.

**When:** This feature is available starting mid-August.

**Why:** With the redesigned List Sends experience, you can:

- Skip segment creation entirely with Actionable Lists, which process your audience directly from your Contact or Lead list instead of requiring a Data 360 segment.
- Get emails out faster on time-sensitive campaigns. List-based sends no longer require segment processing, which can delay delivery or cause failed sends.
- Configure your message on one page instead of clicking through separate modal pages. Audience, message type, and save location are all visible together, so it's easy to see what's done and what's left.

**How:** From the Marketing app, access Leads or Contacts and apply a filter to select your intended recipients. Click **Send Email** to start the workflow.

![The single-page experience for defining the message type, audience, and save location of an email defined from a list view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/marketing/rn_mktg_list_sends.png)

In Free Suite, emails go out immediately. Starter Suite, Pro Suite, Foundations, and Marketing Cloud editions add the option to schedule sends for later.

In Free Suite, Starter Suite, Pro Suite, and Foundations, access List Sends from Marketing Home. In Marketing Cloud editions, access List Sends from the Contacts or Leads list view.