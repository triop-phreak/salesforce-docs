---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9d5ffe15219ba6247ea7e733ba678804f8f5b7c82588578ff35d67c4c7690aa
title: Contact Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_contact_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_contact_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc4fca4c141be3663bd5b083075cfd6f4985351389204ac259626497112f991b
description: The Contact object is used with the Account object to represent an individual shopper. When not using person accounts, a contact and standard account together represent an individual shopper. When using person accounts, contacts aren’t used for individual shoppers. A business account buyer or shopper always has a contact and a standard account.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Contact Fields

The Contact object is used with the Account object to represent an individual shopper. When not using person accounts, a contact and standard account together represent an individual shopper. When using person accounts, contacts aren’t used for individual shoppers. A business account buyer or shopper always has a contact and a standard account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Contact object.

 
| Field Label | Description |
| --- | --- |
| Account Name | The name of the account the contact is assigned to. |
| Assistant | The name of the contact’s assistant. |
| Asst. Phone | The phone number of the contact’s assistant. |
| Birthdate | The birth date of the contact. |
| Contact Owner | The owner of the account the contact is assigned to. |
| Description | The description of the contact. |
| Do Not Call | Indicates that the contact doesn’t want to receive calls. |
| Email | The email address for the contact. |
| Email Opt Out | Indicates whether the contact has opted out of email (true) or not (false). |
| Fax | The fax number for the contact. |
| Fax Opt Out | Indicates whether the contact has opted out of receiving faxes (true) or not (false). |
| Home Phone | The home phone number for the contact. |
| Individual | The ID of the data privacy record associated with the contact. |
| Lead Source | The lead source for the contact. |
| Mailing Address | The mailing address for the contact. |
| Mobile | The mobile phone number for the contact. |
| Name | The name of the contact. |
| Other Address | The alternate address for the contact. |
| Other Phone | The alternate phone number for the contact. |
| Phone | The phone number for the contact. |
| Reports To | The name of the contact’s supervisor or manager. |
| Title | The title of the contact, such as CEO or Vice President. |

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")