---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65512081adffcecbe6799726e36727af42cc009f3db9a6302b36829cba6a8ec4
title: When to Use Salesforce Interactions Web SDK If Using Marketing Cloud Personalization and Data 360
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/c360-a-when-to-use-salesforce-web-sdk.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-when-to-use-salesforce-web-sdk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38eb01a17ef583f27e005d8da1582bfa2a2c0a037eb1a39f493f087b3bd08030
products:
  - Data 360
---
# When to Use Salesforce Interactions Web SDK If Using Marketing Cloud Personalization and Data 360

Salesforce Interactions Web SDK can be used in Data 360 but also if you’re using Data 360, Marketing Cloud Personalization (formerly Interaction Studio), or both Data 360 and Marketing Cloud Personalization. If you’re transitioning from Data 360 to Marketing Cloud Personalization, update your Salesforce Interactions Web SDK configuration. When you update the configuration, you can send data to Marketing Cloud Personalization only and use the Marketing Cloud Personalization connector to ingest data into Data 360.

The table shows when Salesforce Interactions Web SDK is used and depends on your use of Data 360 and Marketing Cloud Personalization connector:

| Products used                                                   | Use                                                                                                                                                                                 |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Marketing Cloud Personalization Only                            | Salesforce Interactions Web SDK                                                                                                                                                     |
| Data 360 Only                                                   | Salesforce Interactions Web SDK                                                                                                                                                     |
| Data 360 and Marketing Cloud Personalization                    | Marketing Cloud Personalization connector                                                                                                                                           |
| The transition from Data 360 to Marketing Cloud Personalization | To send data to Marketing Cloud Personalization only, update the Salesforce Interactions Web SDK configuration. The Marketing Cloud Personalization connector creates data streams. |
