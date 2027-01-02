---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dab09cb66e7b5623bbe14b61cb78e9eada66b1a7aae788ba9eb66c4471d1159d
title: Get the Health Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/bot-api/einstein-bot/guides/sdk/sdk-get-health-status.md
canonical_url: https://developer.salesforce.com/docs/service/einstein-bot-api/guide/sdk-get-health-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ce65b24083e67df3881b7b757501d7dfaf60cbff0a514ed6cdf8ac4be16219a
products:
  - Salesforce Platform
---
# Get the Health Status

Both the `BasicChatbotClient` and `SessionManagedChatbotClient` interfaces provide the `getHealthStatus()` method to retrieve the bot’s health status.

```java
Status status = client.getHealthStatus();
boolean isRuntimeUp = status.equals(StatusEnum.UP);
```
