---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d89d5863932db1830464a80fe30f1f00a6b30c445be2aaf8158931e68a78a96
title: Considerations for Custom CSV Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_qli_import_considerations_custom_csv_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_qli_import_considerations_custom_csv_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d87b2a3c930860079c86ad2eed4d4dbd66017bd4ffdb080350a15e36f117912a
description: Download and review the default CSV template headers to determine if a custom version is necessary. If you use custom templates, adhere to these requirements.
products:
  - Revenue Cloud
release: "264"
---
# Considerations for Custom CSV Template

Download and review the default CSV template headers to determine if a custom version is necessary. If you use custom templates, adhere to these requirements.

- Include a unique row identifier, such as RowNumber.
- Include a unique product identifier, such as ProductCode.
- Include the product quantity, such as Quantity.
- Include the product selling model, such as ProductSellingModelName.
- Include the billing frequency when you turn on Billing.
- Exclude headers for read-only or calculated fields, such as List Price and Net Unit Price.
- Limit the template to 18 columns.
    - The Data Processing Engine definition supports 20 columns, but the Transaction Management flow adds the quoteId and quoteLineGroupId columns at run time.
- Create attributes in the extended Sales Transaction context definition and map them to any custom fields added to the template.