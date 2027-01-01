---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ea8b872f0a4e3b6eba1b78bb40520927b5a97eff6f9e0eb31de25e7f38bf4f5
title: Utils.widget.SignatureCapture()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_widget.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_widget.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a33c54844d3c5f493da0eea94d340809a4d9d819ece27a675a96f7d708d5069
description: Signature Capture Widget enables the signature control on the device. The signature capture control uses a DIV to specify the signature area. The Pkey and table name for each signature control is passed to the widget as a blob object. Framework forms the path, and then the path is updated in the Business Object.
products:
  - Consumer Goods
release: "264"
---
# Utils.widget.SignatureCapture()

Signature Capture Widget enables the signature control on the device. The signature capture control uses a DIV to specify the signature area. The Pkey and table name for each signature control is passed to the widget as a blob object. Framework forms the path, and then the path is updated in the Business Object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- Title: Indicates the title of each signature control, which indicates the role of the person who signs.
- Binding: Indicates the Pkey and name of the table in which the signature will be saved.
- Visibility and Editability: Indicates whether the signature is editable and/or visible for the role.

## Example

```

{
xtype: 'SignatureCapture',
itemId: 'TestUISignatureControl01'
,
bindings: [
{ resource: true, target: 'title',type: 'Label',
id:'FrameworkReferenceCustomerMDUI_TestUISignatureControl01Id',bindingMode:
'ONE_TIME', defaultValue: 'Signature'}
,
{target: 'mediaPath', type: 'Text', binding: '@process.customerDetail.signature',
bindingMode:'TWO_WAY'
}
,
{target: 'eaRightsVisible', type: 'Visible', binding: '@application.mySigVisible'}
,
{target: 'eaRightsEditable', type: 'Editable', binding: '@application.mySigEditable'}
,
{target :'visibilityRoles',
type :'Visible',
roles: {
}
}, {target :'editabilityRoles',
type :'Editable',
roles: {
}
```