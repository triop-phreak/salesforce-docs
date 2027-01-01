---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 587ca674c0a9397d2a067254ffaeb16983091e6c6445028e995790a2b728bca9
title: Account Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_account_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_account_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0c7bc94eec45ae2e42c2895d2a7e1929c78e6433fb29a6afb21a28883b1c097
description: The Account object represents an individual shopper. When using person accounts, an account of the Person Account record type represents an individual shopper. When not using person accounts, a standard account and contact together represent an individual shopper. A business account buyer or shopper always has a standard account and a contact.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Account Fields

The Account object represents an individual shopper. When using person accounts, an account of the Person Account record type represents an individual shopper. When not using person accounts, a standard account and contact together represent an individual shopper. A business account buyer or shopper always has a standard account and a contact.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Account object.

 
| Field Label | Description |
| --- | --- |
| Account Name | The name of the account. If the account is a person account, the account name is the concatenation of the first name, middle name, last name, and suffix of the associated person contact. |
| Account Number | The account number assigned to this account (not the unique, system-generated ID assigned during creation). |
| Account Owner | The user who owns the account. |
| Account Record Type | The ID of the record type assigned to the account. |
| Account Source | The source of the account record, for example, advertisement or trade show. |
| Annual Revenue | The estimated annual revenue of the account. |
| Assistant | The name of the assistant assigned to the account. |
| Asst. Phone | The phone number of the assistant assigned to the account. |
| Billing Address | The billing address for the account. |
| Birthdate | The birth date of the contact assigned to the account. |
| Department | The department the account is assigned to. |
| Description | The description of the account. |
| Email | The email address for the account. |
| Email Opt Out | Indicates whether the account has opted out of email (true) or not (false). |
| Employees | The number of employees working at the company represented by the account. |
| Fax | The fax number for the account. |
| Home Phone | The home phone number for the account’s contact. |
| Individual | The ID of the data privacy record associated with the account. |
| Industry | The industry associated with the account. |
| Lead Source | The lead source for the account. |
| Mailing Address | The mailing address for the account. |
| Mobile | The mobile phone number for the account |
| Other Address | The alternate address for the account. |
| Other Phone | The alternate phone number for the account. |
| Ownership | The ownership type for the account, for example, private, public, or subsidiary. |
| Parent Account | The name of the parent account, if any. |
| Phone | The phone number for the account |
| Rating | The prospect rating for the account, for example, hot, warm, or cold. |
| Shipping Address | The shipping address for the account. |
| Title | The title for contact assigned to the account. |

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")