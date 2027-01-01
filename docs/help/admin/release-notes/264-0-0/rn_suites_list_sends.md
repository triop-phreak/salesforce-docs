---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bbbe0105d0b5c71b3dc560253a0a708b144269c2cb2c306503d50fb2d72ea62
title: Skip the Wait When Sending Emails to Contact and Lead Lists in Salesforce Suites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_suites_list_sends.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_suites_list_sends.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c2d423ebadb87c13e2ab12b89d65fc9c1b582e8829f4a252d0fedfcd7f39416
description: Send promotional, transactional, or relational emails to your Contact and Lead lists without the extra processing step it used to require. Previously, sending emails from lists required creating a Data 360 segment, which introduced delays and occasional failed sends. The redesigned List Sends experience also brings the initial message configuration and audience selection steps into a single page. Use the audience creation agent to build a new audience list and use the Email Authoring Agent to draft your message, all within the List Sends experience.
products:
  - Cross Cloud
release: "264"
---
# Skip the Wait When Sending Emails to Contact and Lead Lists in Salesforce Suites

Send promotional, transactional, or relational emails to your Contact and Lead lists without the extra processing step it used to require. Previously, sending emails from lists required creating a Data 360 segment, which introduced delays and occasional failed sends. The redesigned List Sends experience also brings the initial message configuration and audience selection steps into a single page. Use the audience creation agent to build a new audience list and use the Email Authoring Agent to draft your message, all within the List Sends experience.

**Where:** This change applies to Lightning Experience in Free Suite, Starter Suite, and Pro Suite editions.

**When:** This feature is available starting in mid-August 2026.

**Why:** With the redesigned List Sends experience, you can:

- Skip segment creation entirely with Actionable Lists or the audience creation agent, which process your audience directly from your Contact or Lead list instead of requiring a Data 360 segment.
- Get emails out faster on time-sensitive campaigns. List-based sends no longer require segment processing, which can delay delivery or cause failed sends.
- Configure your message on one page instead of clicking through separate pages. Audience, message type, and save location are all visible together, so it's easy to see what's done and what's left.

**How:** From the Marketing app, access Leads or Contacts and apply a filter to select your intended recipients. Click **Send Email** to start the workflow.

![The single-page experience for defining the message type, audience, and save location of an email defined from a list view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_264_mktg_list_sends.png)

In Free Suite, emails go out immediately. In Starter Suite and Pro Suite, you can also schedule sends for later.

Access List Sends from Marketing Home.