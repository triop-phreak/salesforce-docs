---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1753576b7cef7cfcbf2dda4d3fac7e57c66ce32f5f6255ea5a7b7c0bf3616ed
title: Understand Mandatory Pages in Presentations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_mandatory_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_mandatory_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75f2e3fe0abd34fd5daf90b5471e620f6c068fc9554ecf67759021e2148679e7
description: Mandatory presentation pages help to keep interactions compliant by making sure that field users present specified key messages, disclaimers, or safety information. When you configure presentations, you can designate specific pages as mandatory to prevent users from bypassing or overlooking critical content.
products:
  - Life Sciences
release: "264"
---
# Understand Mandatory Pages in Presentations

Mandatory presentation pages help to keep interactions compliant by making sure that field users present specified key messages, disclaimers, or safety information. When you configure presentations, you can designate specific pages as mandatory to prevent users from bypassing or overlooking critical content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Mandatory Pages in Setup

You designate pages as mandatory when you set up and manage presentations in the Admin Console. First, work with your legal or compliance teams to define the required pages for field users to present. Then, when you upload presentation files or when you edit presentation pages individually or in bulk, mark pages as mandatory.

When you define mandatory pages, keep these considerations in mind.

- Mandatory pages represent content that users must show at least one time per presentation session.
- You can mark one or more pages as mandatory within a presentation.
- If a mandatory page contains multiple slides, all slides within that page are mandatory.
- If users click a button or use a similar action to change content within a mandatory page, the presentation player doesn’t track that content as a separate page, so it doesn’t require users to view it to satisfy the mandatory requirement.

## Mandatory Pages in Custom Presentations

Life Sciences Customer Engagement helps to make sure that custom presentations meet your organization's compliance guidelines. When your field users create custom presentations, required pages are denoted with an asterisk. If users add another page from a presentation that has mandatory pages, they must add all mandatory pages to their presentation. To remove a mandatory page, they must remove all other pages from that presentation too.

## Mandatory Pages in the Presentation Player

During interactions with healthcare professionals (HCPs), users can navigate presentations freely in the content library and the presentation player. In the presentation player, Life Sciences Customer Engagement:

- Denotes mandatory pages with an asterisk
- Tracks whether users have presented all mandatory pages
- Prevents users from closing or switching presentations before they share required content by showing a message and highlighting the mandatory pages