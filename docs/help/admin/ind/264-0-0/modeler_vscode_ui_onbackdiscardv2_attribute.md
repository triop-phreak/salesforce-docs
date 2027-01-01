---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3c8ab80c819ab3ef803bacf62f329f6419631c1afb5b59138dcb4251e36cc68
title: onBackDiscardV2 Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ui_onbackdiscardv2_attribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_onbackdiscardv2_attribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43905e228e77ed83ce6b06e51d5ff25b3efd4944ffc6ee9e2409b61bd87f5034
description: Use the onBackDiscardV2 attribute to exit a setup flow without validation or saving. When onBackDiscardV2 is set to true, pressing the back button ends the current process without saving data or user changes, closes the flow UI, and reverts to the previous process without returning any values.
products:
  - Consumer Goods
release: "264"
---
# onBackDiscardV2 Attribute

Use the `onBackDiscardV2` attribute to exit a setup flow without validation or saving. When `onBackDiscardV2` is set to `true`, pressing the back button ends the current process without saving data or user changes, closes the flow UI, and reverts to the previous process without returning any values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Attributes

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_important.png)

Important Always use the `onBackDiscardV2` attribute to configure the discard handling settings for pages. When set to `true`, `onBackDiscardV2` discards unsaved changes by default when exiting a setup flow while `onBackDiscard` saves data.

The table describes the `onBackDiscardV2` attribute.

   
| Attribute | Description | Values | Required? |
| --- | --- | --- | --- |
| onBackDiscardV2 | Changes the discard handling for pages. | Boolean | No. The default value is false. |

## Sample Code

```
<!-- left out details for brevity -->
    <Page pagePattern="SingleSectionDialogPage" cachable="false" onBackDiscardV2="false">
```