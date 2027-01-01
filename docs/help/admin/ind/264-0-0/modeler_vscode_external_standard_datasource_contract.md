---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1362316a60ea33ee2c0becf38cd44ed5714700bc9cf370314a1928c1de4e1f2d
title: External and Standard Datasource Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_external_standard_datasource_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_external_standard_datasource_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d9470f6fd64a83fd8dd9080312fccf8c25f28accfaccae219bcc1a0c6d7eaf2
description: The result of using either of these two formats is the same; it’s just the modeling approach that’s different. However, in the documents that describe the XML syntax in more detail, we discuss only the syntax for standard data source contracts.
products:
  - Consumer Goods
release: "264"
---
# External and Standard Datasource Contracts

The result of using either of these two formats is the same; it’s just the modeling approach that’s different. However, in the documents that describe the XML syntax in more detail, we discuss only the syntax for standard data source contracts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

- **[External Format](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_external_datasource_contract.htm&release=264.0.0&type=5)**  
    The generator currently supports data source contracts written by using the external format, also known as the old or manual format. Many of the oldest core data source contracts were created by using this format, and it’s still possible to create data source contracts by using this format in a text editor.
- **[Standard Format](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_standard_datasource_contract.htm&release=264.0.0&type=5)**  
    Use the standard format for all new datasource contracts. To use the standard format, set the external attribute in the `<DataSource>` tag to False.