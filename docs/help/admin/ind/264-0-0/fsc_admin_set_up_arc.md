---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1c2fe4e4efe38a2e80b1c92e80cd34c3b96b664e7ddc704f855ae31a67405d9
title: Set Up Actionable Relationship Center Permissions in Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_set_up_arc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_arc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54316c9c9edaff4105966cdccc86f2fa4a6ac6a6fdbc99c24b91dd54b6b87a5c
description: Set up the Actionable Relationship Center (ARC) to start building relationship graphs and allow your users to interact with graphs on record pages. These setup steps are the same regardless of which version of ARC that you plan to use.
products:
  - Financial Services
release: "264"
---
# Set Up Actionable Relationship Center Permissions in Financial Services Cloud

Set up the Actionable Relationship Center (ARC) to start building relationship graphs and allow your users to interact with graphs on record pages. These setup steps are the same regardless of which version of ARC that you plan to use.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Keep these things in mind.

- Both versions of the Actionable Relationship Center use the same permission set.
- ARC requires that the Association Type field of the Account-Account Relationship object has active picklist values with the following API Names: Group, Member, and Peer.

- **[Create an Actionable Relationship Center Permission Set in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_arc_permset.htm&release=264.0.0&type=5)**  
    Allow users to create and view ARC Graphs.
- **[Assign Actionable Relationship Center Permissions to Financial Services Cloud Users](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_assign_perms.htm&release=264.0.0&type=5)**  
    Give users access to the Actionable Relationship Center and ARC components.

#### See Also

- [_Salesforce Help_: Set Up Association Types (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_association_types.htm&type=5&language=en_US)
- [_Salesforce Help_: Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/articleView?id=lightning_app_builder_customize_lex_pages.htm&language=en_US)