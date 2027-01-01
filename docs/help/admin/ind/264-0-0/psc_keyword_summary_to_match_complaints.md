---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7df689ce51ad1eb9e70c075dd9f6f100a07fbcd4b85adb884c3d05fb40a4127e
title: Keyword Summary to Match Complaints
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_keyword_summary_to_match_complaints.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_keyword_summary_to_match_complaints.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad3b53f4dcb54c3590f640ac7db00ecbaa456a61a3b2a3d3d774af812def67c9
description: From the complaint description, create a comma-separated list of keywords for a complaint and store the keywords in the Complaint Summary field. These keywords are used to search for and find matching complaints.
products:
  - Public Sector
release: "264"
---
# Keyword Summary to Match Complaints

From the complaint description, create a comma-separated list of keywords for a complaint and store the keywords in the Complaint Summary field. These keywords are used to search for and find matching complaints.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Public Sector Solutions includes these components to create the keyword summary.

- Update Complaint Summary and Resolution Priority: A record-triggered flow that runs when a public complaint is created or updated.
- Find Complaint Keywords: A prompt template that the flow calls to get a comma-separated list of keywords from the complaint description.

When a public complaint is created or updated, the Update Complaint Summary and Resolution Priority flow calls an action to run the Find Complaint Keywords prompt template. After the prompt template runs and returns the keywords, the flow saves the keywords in the Complaint Summary field of the public complaint record.

The keywords in the Complaint Summary field are used by agent actions to semantically search for similar complaints or relevant regulatory codes.