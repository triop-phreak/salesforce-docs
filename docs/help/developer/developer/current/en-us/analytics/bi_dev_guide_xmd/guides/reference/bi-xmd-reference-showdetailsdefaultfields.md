---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a04c89bec2acc73e5b5641e0b1b89cbcfd0c1c99900087fb941558e2cd267c6
title: ShowDetailsDefaultFields in XMD
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_xmd/guides/reference/bi-xmd-reference-showdetailsdefaultfields.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-reference-showdetailsdefaultfields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d01b1a72ad053c7ec5f2eeafd4e453745b890874e6931b784fbcbc2dece3604
products:
  - CRM Analytics
---

# ShowDetailsDefaultFields in XMD

Specify the default fields that appear in a Analytics values table. You can override the defaults and show other fields when you create a values table.

The `ShowDetailsDefaultFields` section doesn’t have children parameters.

| Parameter                | Description                                                                                                                                                                                                                                                                   |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| showDetailsDefaultFields | List of fields that display by default in a values table. If not specified, the first five dimensions and first five measures, alphabetically, appear. Example: `"showDetailsDefaultFields":["Sales", "Profit", "Customer_Name", "Product_Category", "Product_Sub_Category"]` |

**See Also**

- [Change the Default Fields for a Values Table](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/concept/bi-xmd-values-table-set-default-fields.md)
