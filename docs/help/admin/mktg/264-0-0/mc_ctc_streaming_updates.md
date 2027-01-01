---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45732a49601ee67f79689dbf4f3adc687e717ea8629476dfaaeadf333eda800e
title: Streaming Catalog Updates Through Collect Tracking Code
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ctc_streaming_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ctc_streaming_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10a96c13f9bd71d43223b34a8f678fedd381083dea47ade8cdefea35286c35d8
description: To configure server-side streaming updates for items in your catalog, use the API key or catalog import option. Streaming updates replaces the standard file upload process.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Streaming Catalog Updates Through Collect Tracking Code

To configure server-side streaming updates for items in your catalog, use the API key or catalog import option. Streaming updates replaces the standard file upload process.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_important.png)

Important Streaming updates using client-side JavaScript isn’t supported.

To remove an item from the pool of recommendable items, use the API.

- Requests to the server-side streaming updates service via HTTP aren’t accepted. Instead, use HTTPS in all requests to the streaming update service.
- API keys sent as URI query parameters aren’t accepted. Instead, move the API key into the body of the request.

In this example, replace `MID` with the account ID of the business unit used for Collect Tracking Code.

```json
{
  "api_key": "a1234567-cccc-1234-a123-12345a123456",
  "payload": {
    "item": "INSERT_ITEM",
    "unique_id": "INSERT_UNIQUE_ITEM_ID",
    "item_type": "INSERT_ITEM_TYPE",
    "name": "INSERT_ITEM_NAME_OR_TITLE",
    "url" : "INSERT_ITEM_URL",
    "INSERT_ATTRIBUTE_NAME": "INSERT_ATTRIBUTE_VALUE"
  }
}
```

#### See Also

- [Install Collect Tracking Code](https://help.salesforce.com/s/articleView?id=mktg.mc_ctc_install_collect_code.htm&release=264.0.0&type=5 "Learn how to configure your site to use Collect Tracking Code.")
- [Einstein Recommendations Prerequisites](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_personalization_builder_prerequisites.htm&release=264.0.0&type=5 "Learn about the prerequisites for implementing Einstein Recommendations.")