---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42a8fd43ced3119747be6496eb4593c1b44c8c411b9f17a37fea7386b0d53ad6
title: New and Changed Connect REST APIs in Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_loyalty_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_connect_api_resources.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce2b6f7fcfec4bec2e90223ce63c55ada4e4ed15137ba8e8ee0ee912f1a78e1a
description: Learn more about the new and changed resources available with Loyalty Management and Global Promotions Management.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New and Changed Connect REST APIs in Loyalty Management

Learn more about the new and changed resources available with Loyalty Management and Global Promotions Management.

Link a loyalty program member with a specified partner program

Make a POST request to the `/loyalty/programs/programName/members/membershipNumber/partners/partnerName/link` resource.

New request body: Link Program Member Partner Input

New response body: Link Program Member Partner

Unlink an existing association between a loyalty program member and a partner program

Make a POST request to the `/loyalty/programs/programName/members/membershipNumber/partners/partnerName/unlink` resource.

New request body: Unlink Program Member Partner Input

New response body: Unlink Program Member Partner

## Changed Connect REST API Request Bodies

These request bodies have changes.

Promotion Reward Application Input

This request body of the Promotion Rewards API has this new enum property.

`journalCreationMode`—Specifies whether to create a transaction journal record and, if so, where to store the data.