---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58df2a468b55da8467438321995f93c7647f1f886236414a39946f21b9247df3
title: Update an External File Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_external_files_update_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_external_files_update_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8732dd5cf24ecdb879d34e7e16d1bddaf98ceaada4e70e0c48bb43b405563e22
description: Convert the updated C3JS or D3 library to base-64 encoded string and append the encoded string to the external file contract.
products:
  - Consumer Goods
release: "264"
---
# Update an External File Contract

Convert the updated C3JS or D3 library to base-64 encoded string and append the encoded string to the external file contract.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

1. In the Terminal or at the command prompt, change the directory to the location where the updated version of the C3JS or D3 library is located.
2. To convert the binary data of the external file to a base64 string, run `sf modeler workspace utils base64encode`. For example, to obtain the base64-encoded string for C3JS zip, run: `sf modeler workspace utils base64encode --input ./C3JS.zip`
3. Copy the base64-encoded string to the CDATA block of the C3JS external file contract. Make sure you wrap the base64-encoded string in the CDATA block.
4. Update the version value to match your updated external file.
5. Save your changes.