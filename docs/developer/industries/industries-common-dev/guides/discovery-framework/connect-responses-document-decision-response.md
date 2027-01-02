---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff45614e02b7f08161889183283981aec2d2ad9a2f9cf49e30949f0794bd77ee
title: Document Decision Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/connect-responses-document-decision-response.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-document-decision-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 185668a7bbac8795e02a565006f88a261d340589f7ab675059a4fd268d60ee9f
products:
  - Industry Solutions
---

# Document Decision Output

Output representation of the Document Decision response, including Decision Table output.

| Property Name                      | Type                                                                                             | Description                                                                                                             | Filter Group and Version | Available Version |
| ---------------------------------- | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `decisionTable​Document​Decisions` | [Decision Table Document Decision Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-table-document-decision.md) | Decision Table output.                                                                                                  | Big, 59.0                | 59.0              |
| `message`                          | String                                                                                           | Message with information about the success or failure of the request. A success message includes the number of results. | Small, 59.0              | 59.0              |
| `status`                           | String                                                                                           | Indicates whether the request succeeded (`true`), or failed (`false`).                                                  | Small, 59.0              | 59.0              |
