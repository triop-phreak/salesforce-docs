---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29481c68df55e08e378745ef38d12d5518ad53d992eef2e1fb4ea313da2bb529
title: refreshEARights(includeLists)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_bindingutils_refresh_ea_rights.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_bindingutils_refresh_ea_rights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8411006a0516ddd3c8d11916ea6af245404bf954152b36553778238d88fe079
description: Reapplies the edit and access rights for the current UI page according to the edit and access right bindings set for the various UI elements on the page. When the function is called, the changes take place immediately on the UI.
products:
  - Consumer Goods
release: "264"
---
# refreshEARights(includeLists)

Reapplies the edit and access rights for the current UI page according to the edit and access right bindings set for the various UI elements on the page. When the function is called, the changes take place immediately on the UI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

includeLists: Boolean. If set to true, edit and access rights for UI lists are re-evaluated. If set to false or if not set (null or undefined), all UI lists are excluded from the re-evaluation.

## Example

```

1
2
3
//refresh EA rights for button visibility and detail area

me.setEARights();

BindingUtils.refreshEARights();
```