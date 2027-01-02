---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09fda344ddd9dfd4bdc60a324084a54723f7e52b89faa531e7f0718afd7e33de
title: AsyncResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/asyncresponse.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asyncresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bafa26a54491dde3c75e3182bba9e0126a571a127ff303920317d5453e2e116
products:
  - Marketing Cloud Engagement
---
# AsyncResponse

Contains data that’s returned in response to an asynchronous API request. Responses are retained for 30 days.

## Properties

| Name              | Data Type                                        | Description                                                                                                                                   |
| ----------------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `IncludeObjects`  | Boolean                                          | When `true`, the response includes the API object.                                                                                            |
| `IncludeResults`  | Boolean                                          | When `true`, the response includes the Result objects.                                                                                        |
| `OnlyIncludeBase` | Boolean                                          | When `true`, the response object contains only the base API object information. Includes basic reference data associating object and request. |
| `RespondWhen`     | [RespondWhen](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/respondwhen.md) object             | Specifies which events cause responses to be sent for the request.                                                                            |
| `ResponseAddress` | String                                           | The email address or public URL to send responses to.                                                                                         |
| `ResponseType`    | [AsyncResponseType](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asyncresponsetype.md) object | The type of response associated with an asynchronous operation.                                                                               |

## Related Items

- [Asynchronous Processing](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap_tech_articles_asynch.md)
