---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6121d3eecb2df86c4c9bfdb363f2f523a0e827acc24877a0efe6ac7ee3e976e
title: DataSourceTypeEnum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/datasourcetypeenum.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/datasourcetypeenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e70a1e7dcad183591419204b6a487d541c767c4e333e68a7835729eab6237cb
products:
  - Marketing Cloud Engagement
---
# DataSourceTypeEnum

The origins of a data source used with send definition lists and audience items.

## Values

| Name                 | Description                                                             |
| -------------------- | ----------------------------------------------------------------------- |
| `CustomObject`       | Indicates that the data source originated from a data extension.        |
| `DomainExclusion`    | Indicates that the data source originated from a domain exclusion list. |
| `FilterDefinition`   | Indicates that the data source originated from a list filter.           |
| `List`               | Indicates that the data source originated from a subscriber list.       |
| `OptOutList`         | Indicates that the data source originated from an unsubscribe list.     |
| `SalesForceCampaign` | Indicates that the data source originated from a Salesforce campaign.   |
| `SalesForceReport`   | Indicates that the data source originated from a Salesforce report.     |

## Related Items

- [AudienceItem](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/audienceitem.md)
- [SendDefinitionList](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/senddefinitionlist.md)
- [TriggeredSendExclusionList](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggeredsendexclusionlist.md)
