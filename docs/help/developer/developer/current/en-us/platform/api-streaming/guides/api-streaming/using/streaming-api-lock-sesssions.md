---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: beb2be82d22c2401a4a1902fd31bb1dce4349e7c4bb24081566a4bffdaa69d0f
title: Streaming API Calls Blocked by Security Settings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/streaming-api-lock-sesssions.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/streaming-api-lock-sesssions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78cb55262c2d706d1053be382cd9fdd31e5bdf7108f665e1cff4c1188aec5c48
products:
  - Salesforce Platform
---

# Streaming API Calls Blocked by Security Settings

Streaming API calls can be blocked if the session setting for locking sessions is enabled.

Streaming API calls are blocked when both of these conditions apply.

-   The **Lock sessions to the IP address from which they originated** session setting is enabled in Setup. See [Modify Session Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.admin_sessions.htm&type=5) in *Salesforce Help*.
-   The Streaming API client is using a session ID that was obtained from an IP address that’s different than the client’s IP address.

To resolve this issue, make sure that the IP address from where the session originated matches the client’s IP address. Alternatively, disable the setting for locking sessions.

