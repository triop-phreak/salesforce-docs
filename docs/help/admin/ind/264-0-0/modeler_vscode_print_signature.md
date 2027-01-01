---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9182e5325115ded2ad744cc3b58d521a4881e5af41e4417d50ba7bf85195818a
title: Signature Print in PDF
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_print_signature.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_print_signature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6074f2af854ee4d1b9f54d5cc78b16d06249bc6bcb9f032134e313640ddc2f8c
description: To render signatures in your PDF reports, declare signature attributes in the PrintLayout contract.
products:
  - Consumer Goods
release: "264"
---
# Signature Print in PDF

To render signatures in your PDF reports, declare signature attributes in the PrintLayout contract.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Considerations for declaring signatures in a print layout:

- A maximum of 4 signatures can be added to a single document.
- If there are more than 4 signatures, then only the first 4 signatures passed to the contract are rendered. The remaining signatures are shown as a broken image icon.

The supported attributes are:

   
| Attribute | Description | Data Type | Required |
| --- | --- | --- | --- |
| name | Unique name of the signature. | String | Yes |
| type | Specify Signature. | String | Yes |

If the print engine cannot resolve an image at runtime, a broken image icon is shown. Also, images aren’t supported as attachments.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example To declare a signature:

```
<Declarations>
  <DataDeclaration name="mySignature" type="Signature"></DataDeclaration>
</Declarations>
```

To render a signature in a PDF of print layout, declare the signature as shown here:

`<img src="https://help.salesforce.com/s/%7B%7BDeclarations::mySignature%7D%7D" />`