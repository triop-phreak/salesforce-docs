---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e6c0846938e44c1d24b77836415c5674221c4089b65118e965a0f9fba53bdff
title: Local Name Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_local_name_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_local_name_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 583118baec30feb345137d226b1e0362014fc869c9499d808906577b2848a857
description: Local name fields are additional standard text fields that allow you to define original or translated text for certain fields on Account, Contact, and Lead objects. For example, you can define local name fields for a contact so that their name appears in a language appropriate for their locale.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Local Name Fields

Local name fields are additional standard text fields that allow you to define original or translated text for certain fields on Account, Contact, and Lead objects. For example, you can define local name fields for a contact so that their name appears in a language appropriate for their locale.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Lightning Experience and Salesforce Classic.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

Your users can use local name fields in addition to the other name fields to filter, search for, and categorize records, and to build reports. Local name fields are included in search results.

The following local name fields are available for the Account, Contact, and Lead objects.

 
| Object | Local Name Field |
| --- | --- |
| Account | Account Name (local) |
| Contact | First Name (local) |
| Contact | Last Name (local) |
| Lead | Company Name (local) |
| Lead | First Name (local) |
| Lead | Last Name (local) |

For example, you can define local name fields for a contact in Japan named Yukiko Nakamura:

 
| Field | Value |
| --- | --- |
| First Name | Yukiko |
| First Name (Local) | 由紀子 |
| Last Name | Nakamura |
| Last Name (Local) | 中村 |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note When viewed from a report, empty local name fields display different values depending on whether the report is standard or custom. If the local name field is empty:

- Standard reports display the value from the standard name field. So if First Name (Local) is empty, the value for First Name is displayed.
- Custom reports display an empty value. So if First Name (Local) is empty, the field is displayed empty.

## Enable Local Name Fields

If you don’t see local name fields for accounts, contacts, and leads in your org, have your system administrator log a case with Salesforce Support. Include the following information:

- A business reason for the request
- Your organization ID

Then add your desired local name fields to page layouts and make them visible to appropriate user profiles.

- **[Add Local Name Fields to a Page Layout in Salesforce Classic](https://help.salesforce.com/s/articleView?id=xcloud.admin_local_name_fields_classic.htm&release=264.0.0&type=5)**  
    By default, local name fields don’t appear in page layouts for accounts, contacts, or leads. To see a local name field on one of these pages, add it to the page layout and then make it visible using Field-Level Security settings.
- **[Add Local Name Fields to a Page Layout in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.admin_local_name_fields_lex.htm&release=264.0.0&type=5)**  
    By default, local name fields don’t appear in page layouts for accounts, contacts, or leads. To see a local name field on one of these pages, add it to the page layout and then make it visible using Field-Level Security settings.