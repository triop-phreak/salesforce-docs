---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82d23123263e12ab96359c438b8c1af8ec2b019b7920887c8701676e12794ec4
title: Field Mapping for Financial Account Address
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_account_address_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_account_address_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c24882186bb60dfd1595e7856bbe7a5215474cc1d13018fa29fcfc29f1748607
description: When you plan to migrate metadata and data for the Financial Account Address object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.
products:
  - Financial Services
release: "264"
---
# Field Mapping for Financial Account Address

When you plan to migrate metadata and data for the Financial Account Address object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

In the Financial Services Cloud managed package, address details are represented using the fields within the Financial Account object. In the standard data model, address details are represented using a separate object known as Financial Account Address.

   
| Managed Package API Name | Managed Package Data Type | Standard API Name | Standard Data Type |
| --- | --- | --- | --- |
| Address1\_\_c | Text (80) | Address | Address |
| Address2\_\_c | Text (80) | Address | Address |
| City\_\_c | Text (80) | Address | Address |
| Country\_\_c | Text (80) | Address | Address |
| PostalCode\_\_c | Text (20) | Address | Address |
| State\_\_c | Text (20) | Address | Address |
| — | — | Type | Picklist |
| — | — | ActiveFromDate | Date |
| — | — | ActiveToDate | Date |
| — | — | FinancialAccountId | Master/Detail |
| SourceSystemIdentifier | External Lookup | SourceSystemIdentifier | External Lookup |
| Name | Text (80) | Name | Auto Number |