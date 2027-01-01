---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b23bd82626446fb2059c4eaf503a2b0ba1b135cbfeb3283f5ddaa066ac41501
title: General Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_customization_general.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_customization_general.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da2468251d75b84abbcad716722ca05a8df0507a8331b1f247f347505dc0a13b
description: Add the Request Approval component to record pages so users can submit records for approval without the need for a custom button. Install a release update to address new sharing recalculation behavior.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# General Setup

Add the Request Approval component to record pages so users can submit records for approval without the need for a custom button. Install a release update to address new sharing recalculation behavior.

- **[Submit Records for Approval by Using the Request Approval Component](https://help.salesforce.com/s/articleView?id=release-notes.rn_lab_request_approval_component.htm&release=260&type=5)**  
    Add the Request Approval component to record pages to integrate autolaunched flow approval processes into your record pages. Configure the component in Lightning App Builder to require submitters to select the first approver and add comments about their approval request. The component works only with Flow Approval Processes, not with Classic Approval Processes.
- **[Button Order Was Updated on User Records](https://help.salesforce.com/s/articleView?id=release-notes.rn_customization_user_buttons.htm&release=260&type=5)**  
    For a more consistent navigation experience, the Cancel button now appears first when you edit user records in Setup.
- **[Update Apex Code and Flows for Changed Sharing Recalculation Behavior (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_customization_apex_sharing_ru.htm&release=260&type=5)**  
    To optimize performance after large-scale updates to groups or roles, Salesforce now performs some sharing recalculations asynchronously. If Apex code and flows require that share records be updated immediately, the code and flows can break when this release update is enforced. Update Apex classes, tests, and flows that update group membership or roles if they rely on synchronous sharing recalculation. This update is available starting in Spring ’26.