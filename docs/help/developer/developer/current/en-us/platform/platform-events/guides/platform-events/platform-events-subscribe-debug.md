---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bcd3d953bac7a721075c4c4475d3080848eef7f2a10ddfd0b77532f027d61c3
title: Set Up Debug Logs for Event Subscriptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-subscribe-debug.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-debug.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee8a68d810dfc0ae98f088a8b788ee658d7edf45f3df47a99d9ea2ad1e3b9f19
products:
  - Salesforce Platform
---

# Set Up Debug Logs for Event Subscriptions

Debug logs for platform event triggers, event processes, and resumed flow interviews are created by Automated Process and are separate from their corresponding Apex code logs. For a platform event trigger with an overridden running user, debug logs are created by the specified user. The debug logs aren’t available in the Developer Console’s Log tab.

-   **[Add a Trace Flag Entry for the Default Automated Process User](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-debug-autoproc.md)**  


    To collect logs for an event subscription, add a trace flag entry for the Automated Process entity in Setup.

-   **[Add a Trace Flag Entry for the Overridden User](https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-subscribe-debug-config-user.md)**  


    To collect logs for an Apex trigger whose default running user is overridden, add a trace flag entry for the user in Setup.


**See Also**  


-   [*Salesforce Help*: Set Up Debug Logging](https://help.salesforce.com/articleView?id=code_add_users_debug_log.htm)

