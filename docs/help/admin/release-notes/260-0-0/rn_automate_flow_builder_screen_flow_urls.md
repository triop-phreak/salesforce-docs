---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca051955d26babe66da10d1369990bd3581b0c4a24f0f491ebcf4b5480a35bf0
title: Open Screen Flows in Lightning Experience with a URL (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_builder_screen_flow_urls.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_screen_flow_urls.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e62a53715f57184520782f12b09721c7943def44f09516c1ba13abac89d394c7
description: Launch screen flows in Lightning Experience and Lightning console apps with a new standardized URL format. Opening flows in Lightning has several benefits, such as faster performance, keeping your users in Lightning console apps, and providing a more consistent browser experience. You can also pass information into your flow through its URL. The new URL format also supports the Salesforce Cosmos theme, and flow local actions.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Open Screen Flows in Lightning Experience with a URL (Generally Available)

Launch screen flows in Lightning Experience and Lightning console apps with a new standardized URL format. Opening flows in Lightning has several benefits, such as faster performance, keeping your users in Lightning console apps, and providing a more consistent browser experience. You can also pass information into your flow through its URL. The new URL format also supports the Salesforce Cosmos theme, and flow local actions.

**Where:** This change applies to Lightning Experience in Essentials, Professional, Enterprise, Unlimited, and Developer editions.

**How:** To open a flow in Lightning Experience, append `/lightning/flow/YourFlowNameHere` to your URL. To run a specific flow version, append `/lightning/flow/YourFlowNameHere/versionId` to your URL. Flows that open in Lightning Experience have improved performance because most required Lightning components are already loaded into the browser session. In Lightning console apps, your tabs are preserved when a flow opens, and you can switch to other tabs while the flow is working. Using the new URL format also ensures that your browser behaves consistently, with forward, back, and your browser history working as expected.

To pass data into a flow through its URL, append ?flow\_\_variableIdHere=value to the end of your URL. For example, to pass a case number into a flow, `/lightning/flow/YourFlowNameHere?flow__variableIdHereID={!Case.CaseNumber}`.

Use `&` to append multiple variables into a flow. For example, `/lightning/flow/YourFlowNameHere?flow__varUserFirst={!$User.FirstName}&flow__varUserLast={!$User.LastName}` passes both the user first name and last name into the flow.

#### See Also

- [_Salesforce Help_: Choosing Between Lightning and Non-Lightning Flow URL Formats](https://help.salesforce.com/s/articleView?id=flow_distribute_internal_url_lightning_vs_lightning_out.htm&type=5&language=en_US)
- [_Salesforce Help_: Customize a Flow URL to Control Finish Behavior](https://help.salesforce.com/s/articleView?id=flow_distribute_internal_url_returl.htm&type=5&language=en_US)
- [_Salesforce Help_: Send Variable Values to a Flow Using the Flow's URL](https://help.salesforce.com/s/articleView?id=flow_distribute_internal_url_variable.htm&type=5&language=en_US)