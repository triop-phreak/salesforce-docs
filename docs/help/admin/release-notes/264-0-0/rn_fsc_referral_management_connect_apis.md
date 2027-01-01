---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4174ea6ae557c07661d62fddfa5a4d9096a304ac5a191a459d46c9d87c8a5beb
title: New Connect REST APIs in Referral Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fsc_referral_management_connect_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_referral_management_connect_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22db063987a4adfd320ace973459104dac3ca2fbd136f3e25f8153529d51a616
description: Use the referral management card layout endpoints to design how referral information appears on the referral record page. A card layout groups fields into cards and sections, configures the receiver record page, and a form configuration configures the referral intake form. Save the context definition and the expression set that referral assignment rules use.
products:
  - Cross Cloud
release: "264"
---
# New Connect REST APIs in Referral Management

Use the referral management card layout endpoints to design how referral information appears on the referral record page. A card layout groups fields into cards and sections, configures the receiver record page, and a form configuration configures the referral intake form. Save the context definition and the expression set that referral assignment rules use.

Create, update, and list referral card layouts

Make a GET or PUT request to the new `/connect/referral-management/card-layouts` resource.

New response body for GET: Referral Detail Card Layout

New request body for PUT: Referral Detail Card Layout Input

New response body for PUT: Referral Detail Card Layout List

Get, delete, or activate or deactivate a referral card layout

Make a GET, PATCH, or DELETE request to the new `/connect/referral-management/card-layouts/{layoutId}` resource.

New response body for GET: Referral Detail Card Layout Detail

New request body for PATCH: Referral Detail Card Layout Status Update Input

New response body for PATCH: Referral Detail Card Layout Status Update

New response body for DELETE: Referral Detail Card Layout Delete

Save the referral assignment context definition

Make a PUT request to the new `/connect/referral-management/assignment-rules/context-definition` resource.

New request body: Referral Assignment Rules Context Definition Input

New response body: Referral Assignment Rules Context Definition Save

Save the referral assignment expression set

Make a PUT request to the new `/connect/referral-management/assignment-rules/expression-set` resource.

New request body: Referral Assignment Rules Expression Set Input

New response body: Referral Assignment Rules Expression Set Save