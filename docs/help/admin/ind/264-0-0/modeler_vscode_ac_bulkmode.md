---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af86cd6734cc70a78d0e49a1760f6ac6a3a340b27061d281c1c5774e1e2939f6
title: Bulk Mode for Named Fetch Trees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_bulkmode.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_bulkmode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cef6ff66b197a393968689234533fbbb36a193776c88a64fcddf103f9f562f2
description: Bulk mode allows you to request for the download of multiple named fetch trees. Bulk downloads take lesser time to fetch NFTs as multiple NFT requests are downloaded in a single request.
products:
  - Consumer Goods
release: "264"
---
# Bulk Mode for Named Fetch Trees

Bulk mode allows you to request for the download of multiple named fetch trees. Bulk downloads take lesser time to fetch NFTs as multiple NFT requests are downloaded in a single request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The NFT requests are added to the BatchNftRequest object in the format:

request.addRequest("NFT\_Name", \["IDs"\])

Where NFT\_Name refers to the name of the NFT and IDs refers to the list of IDs.

Here’s a sample of the example code:

```
var request = new BatchNftRequest();
request.addRequest("NFT_Sales_Folder_Org_Unit", ["0014100000AQc2yAAD"]);
request.addRequest("NFT_Sales_Folder_Account", ["0014100000AQc2yBBF"]);
// ... more request.addRequest
```

Consumer Goods framework provides these APIs that are used together to enable Bulk mode of NFTs:

- Facade.requestBatchNftDataAndWait()
- Facade.requestBatchNftDataAndContinue()
- Facade.getBatchSfOnDemandDataAvailabilityAsync()
- Facade.selectBatchSQLAsync()