---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59b1252f3a6bfcb48f8b93d4fb6cbd0ca39722d1aec5f0294dfda6a3cf7898b5
title: ConnectApi.UserProfileTab
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-user-profile-tab.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-profile-tab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b284b4c220b9fa7758fa138f7947917a5e49eda5c96bf2b1cfcad952429bd485
products:
  - Salesforce Platform
---

# ConnectApi.UserProfileTab

Information about a profile tab.

|Name|Type|Descriptio|Available Version|
|----|----|----------|-----------------|
|`id`|String|The tab’s unique identifier or 18–character ID|29.0|
|`isDefault`|Boolean|Specifies if the tab appears first when clicking the user profile (`true`) or not (`false`)|29.0|
|`tabType`|`ConnectApi.​UserProfile​TabType` Enum|Specifies the type of tab<ul><li>`CustomVisualForce`—Tab that displays data from a Visualforce page.</li><li>`CustomWeb`—Tab that displays data from any external web-based application or web page.</li><li>`Element`—Tab that displays generic content inline.</li><li>`Feed`—Tab that displays the Chatter feed.</li><li>`Overview`—Tab that displays user details.</li></ul>|29.0|
|`tabUrl`|String|The current tab’s content URL (for non built-in tab types)|29.0|

**See Also**  


-   [ConnectApi.UserProfile](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-user-profile.md)

