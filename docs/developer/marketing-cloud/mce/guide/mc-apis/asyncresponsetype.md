---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15b113289a2acc376a8f2e187aa9474a333f87cf0c28008ad462a1cc7b87b747
title: AsyncResponseType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/asyncresponsetype.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asyncresponsetype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c85e649ca0e642f9fca30dc7ed90754ae369bdcb68f5ccdbf4e43969b954f4c
products:
  - Marketing Cloud Engagement
---
# AsyncResponseType

The channels for delivering asynchronous API responses.

## Values

| Name       | Description                                                      |
| ---------- | ---------------------------------------------------------------- |
| `Email`    | The email address to send the response to.                       |
| `FTP`      | Not used.                                                        |
| `HTTPPost` | The callback URL to send HTTP Post responses to.                 |
| `None`     | Indicates that no response is sent for the asynchronous request. |

## Related Items

- [AsyncResponse](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asyncresponse.md)
