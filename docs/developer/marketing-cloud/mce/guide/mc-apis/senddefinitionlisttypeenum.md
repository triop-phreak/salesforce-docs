---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1d1c00591cf1a7179a9d20fe6f4b672d102c9110e135e451ed0599905c6956b
title: SendDefinitionListTypeEnum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/senddefinitionlisttypeenum.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/senddefinitionlisttypeenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cb8593967932d0ea76a2aa21dcb5aa9cd260a86555c2cdae93210b0e76732b6
products:
  - Marketing Cloud Engagement
---
# SendDefinitionListTypeEnum

The roles a send definition list plays in a send (source, exclusion, opt-out, or domain exclusion).

## Values

| Name              | Description                                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------ |
| `DomainExclusion` | Indicates domains to be excluded from sends.                                                                 |
| `ExclusionList`   | Indicates the subscriber list used to exclude an audience from a particular send.                            |
| `OptOutList`      | Defines audience that has opted out of receiving more sends; refers to a publication list.                   |
| `SourceList`      | Indicates list used to send to audience. The source list corresponds to a subscriber list within an account. |

## Related Items

- [AudienceItem](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/audienceitem.md)
- [SendDefinitionList](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/senddefinitionlist.md)
- [TriggeredSendExclusionList](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggeredsendexclusionlist.md)
