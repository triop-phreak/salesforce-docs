---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff661fd85646d5d7075866e8adb2957f5d6476792ef00519176ff002b650540a
title: External Format
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_external_datasource_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_external_datasource_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7f3948831238ce579729002a602d8ee7725f8668c2de00835922a8c61db6e57
description: The generator currently supports data source contracts written by using the external format, also known as the old or manual format. Many of the oldest core data source contracts were created by using this format, and it’s still possible to create data source contracts by using this format in a text editor.
products:
  - Consumer Goods
release: "264"
---
# External Format

The generator currently supports data source contracts written by using the external format, also known as the old or manual format. Many of the oldest core data source contracts were created by using this format, and it’s still possible to create data source contracts by using this format in a text editor.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note To avoid manual migration of data sources, we recommend that you avoid using this format unless you don’t get the desired result by using standard modeled data source contracts. For example, modeled data source contracts don’t currently support CASEs.

To define a new external data source, the value of the external attribute in the <DataSource> tag must be True. Older core data source contracts don’t contain this attribute. These element descriptions reflect the structure and attributes of the underlying XML.

```
<Datasource objectClass="[BusinessObjectName]">
<Database platform="SQLite">
<Insert>
<![CDATA[
<JavaScript code for generating the "Insert" Statement>
]>
</Insert>
<Update>
<![CDATA[
<JavaScript code for generating the "Update" Statement>
]>
</Update>
<Load>
<![CDATA[
<JavaScript code for generating the "Load" Statement>
]>
</Load>
<Delete>
<![CDATA[
<JavaScript code for generating the "Delete" Statement>
]>
</Delete>
</Database>
</Datasource>
```

- Use the <Insert/> block to create entries.
- Use the <Update/> block to modify entries.
- Use the <Delete/> block to delete entries.