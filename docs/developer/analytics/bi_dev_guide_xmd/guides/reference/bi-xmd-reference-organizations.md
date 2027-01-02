---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd7ed17a865ab379fb7d3f325da76b7658b63ae4cae3ec621cc68eeb86e3bf53
title: Organizations in XMD
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_xmd/guides/reference/bi-xmd-reference-organizations.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-reference-organizations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f63c0d240bbcfcd8258ec265e4cda5691499bcfad5b62e150aac725409bcd06
products:
  - CRM Analytics
---

# Organizations in XMD

If your datasets combine records from multiple Salesforce orgs, map Salesforce orgs to their URLs. Analytics uses these mappings to locate a record in a multi-org environment. The organizations section is used for opening links, not performing Salesforce actions.

This example shows the parameters for the `organizations` XMD parameter. The ID uses the 18-character format.

```nolang
"organizations": [
  {
    "id": "00DB00000003brXMAQ",
    "instanceUrl": "https://westregion.my.salesforce.com",
    "label": "West Region Org"
  },
  {
    "id": "00DB0000000pqd1MAA",
    "instanceUrl": "https://eastregion.my.salesforce.com",
    "label": "East Region Org"
  },
  {
    "id": "00DB0000000paacMAA",
    "instanceUrl": "https://southregion.my.salesforce.com",
    "label": "South Region Org"
  },
  {
    "id": "00DB00000001234MAA",
    "instanceUrl": "https://northregion.my.salesforce.com",
    "label": "North Region Org"
  }
 ]
```

The `organizations` section can have the following parameters.

| Parameter   | Description                                                                                       |
| ----------- | ------------------------------------------------------------------------------------------------- |
| id          | Org ID, up to 18 characters Example: `"id": "00DV0025306tGV5MAM"`                                 |
| label       | Display name for the Salesforce org, up to 40 characters. Example: `"label": "Org1"`              |
| instanceUrl | The org’s My Domain login URL. Example: `"instanceUrl": "https://MyDomainName.my.salesforce.com"` |

**See Also**

- [Add Actions to Dimensions](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/concept/bi-xmd-add-record-level-actions.md)
