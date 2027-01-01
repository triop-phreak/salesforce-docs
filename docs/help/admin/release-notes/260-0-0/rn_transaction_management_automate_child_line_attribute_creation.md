---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c2909799d033a9f40c70fd11a5e9b5e48086f1b82d8a4fc16bdd7c67d60f57b
title: Autopopulate Default Child Lines and Attributes During Quote Line Import
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_transaction_management_automate_child_line_attribute_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_automate_child_line_attribute_creation.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eab327fdae0a4e4f7ee84d7b0bf7569f1e3a7e17f97587bbb125effeee214faa
description: Speed up quoting and improve accuracy by using the new Data Processing Engine definition to autopopulate default records related to imported quote lines. When users import quote lines from CSV files, the import process populates default child lines for bundled products, and default quote line item attributes and their values. Users can also import static product bundles and products with static attributes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Autopopulate Default Child Lines and Attributes During Quote Line Import

Speed up quoting and improve accuracy by using the new Data Processing Engine definition to autopopulate default records related to imported quote lines. When users import quote lines from CSV files, the import process populates default child lines for bundled products, and default quote line item attributes and their values. Users can also import static product bundles and products with static attributes.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**Why:** This enhancement makes sure that quotes have the default product configuration after import. When users import quote line items from CSV files, the Data Processing Engine definition creates these records.

- Quote lines for all the child products in the hierarchy that have **Include component by default** selected. See [Product Relationship Management in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_relationships.htm&type=5&language=en_US).
- Related attributes that have **Default Value** selected. See [Configure Product Attributes in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_product_attributes.htm&type=5&language=en_US).

**How:** Clone the latest version of the Create Quote Line Items from a CSV File Data Processing Engine template. Then, on the Revenue Settings page, for Data Processing Engine Definition for Importing Quote Line Items, select your definition.

#### See Also

- [_Salesforce Help_: Quote Line Items Import](https://help.salesforce.com/s/articleView?id=ind.qocal_quote_line_item_import.htm&language=en_US)