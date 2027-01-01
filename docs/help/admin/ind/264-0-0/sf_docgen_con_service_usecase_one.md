---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecf34313edc4a18bc902613702eaf7de64e1785d86e20029dc4ac42ec5d10394
title: "Example: Generating a Contract Document by Using Context Service"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_con_service_usecase_one.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_usecase_one.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40966886a88a77b7b0fe63efd9d87f302f375c0af09e0fecc00d0fecf59a3820
description: Understand how Context Service can streamline contract document generation by mapping structured Salesforce data to template tokens. This setup supports dynamic content, hyperlinks, images, and live updates using a reusable context definition and mapping. Review the context definition structure, mapping, and JSON output that illustrate how Context Service can support contract document generation. It includes elements such as dynamic content, hyperlinks, images, and live updates by using a reusable context definition.
products:
  - Salesforce Document Generation
release: "264"
---
# Example: Generating a Contract Document by Using Context Service

Understand how Context Service can streamline contract document generation by mapping structured Salesforce data to template tokens. This setup supports dynamic content, hyperlinks, images, and live updates using a reusable context definition and mapping. Review the context definition structure, mapping, and JSON output that illustrate how Context Service can support contract document generation. It includes elements such as dynamic content, hyperlinks, images, and live updates by using a reusable context definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

A contract author needs to generate a customer-specific contract that includes account details, key dates, rich formatting such aslogos and hyperlinks, and editable status fields. Context Service makes this possible without Apex or custom data mappers.

## Context Definition Structure

This table shows example nodes, attributes, and their purposes when defining a context structure for contract documents.

  
| Node | Attribute | Purpose |
| --- | --- | --- |
| Contract | StartDate | Show contract start date |
| Contract | DT\_Status | Allow editable contract status |
| Contract | Name | Show customer account name |
| Contract | BillingCity | Include city in billing address |
| Contract | IMG\_CompanyLogo\_src (image) | Embed company logo |
| Contract | HYP\_TermsLink (hyperlink) | Add terms and conditions link |

![Context definition mapping to generate a contract document.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/sf_docgen_context_service_usecase_one_a.png)

Context Mapping Example

![Context mapping to generate a contract document.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/sf_docgen_context_service_usecase_one_b.png)

  
| Context Attribute | Mapped Field in Salesforce | Token Format in Template |
| --- | --- | --- |
| StartDate | Contract.StartDate | {{StartDate}} |
| DT\_Status (True-up) | Contract.Status | {{DT\_Status}} |
| Acccount\_Name | Contract.Account.Name | {{Account\_Name}} |
| Billing\_City | Contract.Account.BillingCity | {{Billing\_City}} |
| IMG\_CompanyLogo\_src (Image) | Contract.CompanyLogoFileName | {{IMG\_CompanyLogo}} |
| HYP\_TermsLink\_url(Hyperlink) | Contract.TermsURL | {{HYP\_TermsLink}} |
| HYP\_TermsLink\_text (Hyperlink Label) | Contract.TermsText | {{HYP\_TermsLink}} |

Sample JSON Output

```
{
  "StartDate": "2025-08-01",
  "Name": "Acme Corporation",
  "Billing_City": "San Francisco",
  "IMG_CompanyLogo": {
    "src": "0697x00000XYZ123"
  }
},
  "HYP_TermsLink": {
    "url": "https://acme.com/terms",
    "text": "View Terms"
  },
  "DT_Status": {
    "objectId": "8007x00000ABC456",
    "objectName": "Contract",
    "fieldName": "Status",
    "fieldValue": "Draft"
  }
}
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)

Note To use this context definition in a Document Generation Process (DGP), set Additional Input Type to Context Service and enter the Contract record ID as the Additional Input. This links the document generation process to the correct contract.