---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 731a869a9ff16d6f6885e9730fd974f9b0fce2f5cbd11bb58e807a233c4d9feb
title: Localize a Print Layout by Using Labels Macro
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_localize_labels.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_localize_labels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c5c79829d0c1876982134c264ae5af4676ff9981874cbe19d35467b26040116
description: Use the Labels macro path to specify dynamic text that is translatable.
products:
  - Consumer Goods
release: "264"
---
# Localize a Print Layout by Using Labels Macro

Use the Labels macro path to specify dynamic text that is translatable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The labels macros path is bound to the label section of the Locale contract and starts with ‘Labels'. The print engine searches for the labels in referenced Locale contracts and replaces the dynamic value with the appropriate content. This helps mainly while translating the labels by referencing the desired locale contracts.

The standard format to reference a label macro in a print layout is:

| Format | Example |
| --- | --- |
| {{Labels::PrintLayouts.<PrintLayoutName>.<labelName>; defaultLabel=<fallback>}} | {{Labels::PrintLayouts.OrderConfirmationPDF.AddressId; defaultLabel=Address:}} |
| {{Labels::<labelName>; defaultLabel= <fallback>}} | {{Labels::AddressId; defaultLabel=Address:}} |
| {{Globals::Yes; defaultLabel= <fallback>}} | – |

When the macros path can’t identify the values within a locale contract, it extracts the value specified in the defaultLabel (optional) attribute. defaultLabel is also used as the value during the label extraction and the Refresh Locale process. The ID of the node in the locale contract (`<PrintLayout id="OrderConfirmationPDF">`) is the name of the folder in which the print contract is available.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_important.png)

Important Label values are case sensitive. If the label casing is disregarded, label extraction fails or is unresolved at runtime.

Here’s an example that describes how the label is extracted from the referenced locale contract. In this macros path, the print engine navigates to the print layout ID `OrderConfirmationPrint` in the PrintLayouts section. It does data lookup for the CustomerNumberId in the list of IDs, then extracts the associated value defined in the text and renders the data in the PDF print document.

```
{{path=Labels::PrintLayouts.OrderConfirmationPrint.CustomerNumberId; defaultLabel="Customer Number"}}
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note You can also shorten the code by directly mentioning the label name as follows: `{{path=Labels::CustomerNumberId; defaultLabel="Customer Number"}}`

```
<!--Labels-->
<tr>
<th width="85">{{Labels::PrdNumberId; defaultLabel=No.}}</th>
<th width="*">{{Labels::TextEmptyId; defaultLabel=Empties}}</th>
<th width="40" alignment="right">{{Labels::DeliveredEmptiesId; defaultLabel=Del.}}</th>
<th width="40" alignment="right">{{Labels::ReturnedEmptiesId; defaultLabel=Ret.}}</th>
<th width="40" alignment="right">{{Labels::TotalQuantityEmptiesId; defaultLabel=Qty}}</th>
<th width="18" alignment="center">{{Labels::TaxClassificationId; defaultLabel=T}}</th>
</tr>
```