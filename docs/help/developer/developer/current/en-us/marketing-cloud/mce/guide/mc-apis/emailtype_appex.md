---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d6d4e20be809e7c3d13cd03d4113654fd3b98d11fdd6c8d31a236ef6d4b3ecb
title: EmailType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/emailtype_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/emailtype_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5017a3f6296242453a33358060e63e6b87458b9c028b22951aaff4555cdd1c4d
products:
  - Marketing Cloud Engagement
---
# EmailType

The HTML versus text formats for an email object. The email type can’t be updated through the API. If your update request specifies a different email type value, the API ignores it.

## Values

| Name               | Description                                                                                                  |
| ------------------ | ------------------------------------------------------------------------------------------------------------ |
| `Normal (HTML)`    | Indicates that messages are formatted as HTML.                                                               |
| `Text Only (Text)` | Indicates that the data extension field holds text data, so the email message consists of text-only content. |

## Related Items

- [Email](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/email.md)
- [Subscriber](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriber.md)
