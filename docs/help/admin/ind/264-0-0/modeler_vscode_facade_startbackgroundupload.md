---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6391bcf522afa1de7fe19410a00fced660b007201d120219767eee9ed1544928
title: startBackgroundUpload()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_startbackgroundupload.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_startbackgroundupload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ef51e5093bd07f5d715eba09c790e730c99ce5c05c584757065f89bfde85c07
description: Uploads changes without full synchronization, which helps to load data faster. This function is supported in the Consumer Goods Cloud Solution.
products:
  - Consumer Goods
release: "264"
---
# startBackgroundUpload()

Uploads changes without full synchronization, which helps to load data faster. This function is supported in the Consumer Goods Cloud Solution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- None

## Returns

- None

## Example

```
<Action actionType="LOGIC" name="UploadAPI" call="Facade.startBackgroundUpload">
    <TransitionTo action="ShowMainMenu" />
</Action>
```