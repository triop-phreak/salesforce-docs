---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b23f65eb85363805f1040317680ae9bbdb8d2143cf18de80ce5f74dff056487
title: AccountDataItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/accountdataitem.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/accountdataitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 546cd5dd3d77dbdb56b5ce3f147e3d860c0886740387e05421f85a45fdd4c752
products:
  - Marketing Cloud Engagement
---
# AccountDataItem

Contains information regarding a child account within a parent account structure.

| Name             | Data Type                             | Description                                     |
| ---------------- | ------------------------------------- | ----------------------------------------------- |
| `AccountType`    | [AccountTypeEnum](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/accounttypeenum.md) | The type of Marketing Cloud Engagement account. |
| `BrandID`        | Int                                   | Specifies brand tags to use on an account.      |
| `ChildAccountID` | Int                                   | Specifies the identifiers for a child account.  |
| `PrivateLabelID` | Int                                   | Specifies the private label for an account.     |
