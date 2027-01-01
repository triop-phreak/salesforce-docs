---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a2119adfe6896ec04c277e0289f52ad378db7788f8d1c2794f74dea805c1f3e
title: External Files Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_external_files_contract_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_external_files_contract_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5885ffb96302a00f15da61c2662e9a549e18c36cb77c384362afa8703dea15e
description: Use external file contracts to update the external libraries that are used in the Consumer Goods offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# External Files Contract

Use external file contracts to update the external libraries that are used in the Consumer Goods offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

By default, the external file contracts for C3JS and D3 libraries are supported. The C3JS and D3 libraries are used in the UIPluginV2 contract to provide charting capabilities in the offline mobile app. The C3JS and D3 contracts reside in $workspace/src/ExternalFiles.

Adding new external file contracts is not supported. You can only edit the C3JS and D3 contracts. For example, an external library is updated with a security patch. After you update the library on your machine, edit the external file contract of that library with the updated data.

The table describes the attributes of the ExternalFiles root node.

   
| Attribute | Description | Value/Pattern | Required |
| --- | --- | --- | --- |
| name | Specifies the name of the external file. | String | Yes |
| npmName | Specifies the name of the npm package of the external file. | String | No |
| displayName | Specifies the descriptive name of the package. | String | No |
| version | Specifies the version of the npm module. | Number | No |
| availableForUI | availableForUI is set to true for both as the only currently supported use case for external files is them being included and used as part of a UIPluginV2 contract. | Boolean | Yes |

The ExternalFiles root node contains only the Content element. The Content element consists of the CDATA block that contains the base64-encoded string of the external file.

- **[Update an External File Contract](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_external_files_update_contract.htm&release=264.0.0&type=5)**  
    Convert the updated C3JS or D3 library to base-64 encoded string and append the encoded string to the external file contract.