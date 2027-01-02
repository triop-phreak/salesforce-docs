---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fed9f0663b5c0b41e3dbb8c92df5810e8565cc7f3a1ecf610339b89b1dedd113
title: CreditMemoLineInvoiceLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-creditmemolineinvoiceline.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-creditmemolineinvoiceline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18707b4afd5a7f85c67ad83af7dc85aad35fe626eb95859b64670c61affc96f4
products:
  - Salesforce Platform
---

# CreditMemoLineInvoiceLine

Represents a junction between a credit memo line and an invoice line. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CreditMemoLineInvoiceLine in the *Billing Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Amount`|Amount|currency| | |18|2|
|`AppliedDateTime`|Applied Date Time|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditMemoLineBalance`|Credit Memo Line Balance|currency| | |18|2|
|`CreditMemoLineId`|Credit Memo Line ID|reference| |18| | |
|`CreditMemoLineInvoiceLineNumber`|Name|string| |255| | |
|`Description`|Description|textarea| |255| | |
|`EffectiveDateTime`|Effective Date Time|datetime| | | | |
|`Id`|Credit Memo Line Invoice Line ID|id| |18| | |
|`ImpactAmount`|Impact Amount|currency| | |18|2|
|`InvoiceLineBalance`|Invoice Line Balance|currency| | |18|2|
|`InvoiceLineId`|Invoice Line ID|reference| |18| | |
|`InvoiceLineTaxId`|Invoice Line Tax ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LegalEntityAccountingPeriodId`|Legal Entity Accounting Period ID|reference| |18| | |
|`LegalEntityId`|Legal Entity ID|reference| |18| | |
|`RelatedCrMemoLineInvcLineId`|Credit Memo Line Invoice Line ID|reference| |18| | |
|`SettlementType`|Settlement Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |
|`UnappliedDateTime`|Unapplied Date Time|datetime| | | | |
|`UnappliedStatus`|Unapplied Status|picklist| |255| | |

