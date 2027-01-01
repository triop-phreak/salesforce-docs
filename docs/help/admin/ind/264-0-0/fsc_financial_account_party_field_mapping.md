---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93f8d816be84b07f467b64d64aa6a9be077cb71391a615e803ed79515f075643
title: Field Mapping for Financial Account Party
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_account_party_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_account_party_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92697ff3931f21edf5bfc04732517f33fe55e23ad6cd11c1625f704d7b56ddc6
description: When you plan to migrate metadata and data for the Financial Account Party object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.
products:
  - Financial Services
release: "264"
---
# Field Mapping for Financial Account Party

When you plan to migrate metadata and data for the Financial Account Party object from the Financial Services Cloud managed package to the standard data model, refer to the field mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

In the Financial Services Cloud managed package, account role details are represented using the Financial Account Role object. In the standard data model, account role details are represented using the Financial Account Party object.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important Starting in Spring ’25, the auto-generated prefix for the financial account party record name is changed from FAR to FAP. To ensure continued functionality and accuracy of the records, review and update any object records, custom queries, Apex class queries, and report filters that currently use the FAR prefix to the new FAP prefix.

   
| Managed Package API Name | Managed Package Data Type | Standard API Name | Standard Data Type |
| --- | --- | --- | --- |
| Active\_\_c | Checkbox | IsRoleActive | Checkbox |
| EndDate\_\_c | Date | RoleEndDate | Date |
| FinancialAccount\_\_c | Master detail | FinancialAccountId | Master-Detail (Financial Account) |
| RecordTypeId\_\_c | Record Type | — | — |
| RelatedAccount\_\_c | Lookup (Account) | AccountId | Lookup (Account) |
| RelatedContact\_\_c | Lookup (Contact) | ContactId | Lookup (Contact) |
| Role\_\_c | Picklist | Role | Picklist |
| Name\_\_c | String | Name | Auto Number |
| StartDate\_\_c | Date | RoleStartDate | Date |
| SourceSystemd\_\_c | String | SourceSystemIdentifier | External Lookup |
| Editable\_\_c | Checkbox | — | — |