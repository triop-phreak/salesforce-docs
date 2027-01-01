---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0777ad54b2190c1829767a017081f2e1bc9d9d9296b0f13ad3ff4281b1f96c3
title: Why Isn't My Encrypted Data Masked?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_masking.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_masking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88b6c21333d910b8900c5c974a382b971b0997a35695cb48d31d1c853e095e1e
description: If the Shield Platform Encryption service isn't available, you can mask data in some types of encrypted fields. Masking data helps you troubleshoot encryption key issues, not control user access to data. If you have data that you don't want some users to see, revisit those users' field-level security settings, record access settings, and object permissions.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Why Isn't My Encrypted Data Masked?

If the Shield Platform Encryption service isn't available, you can mask data in some types of encrypted fields. Masking data helps you troubleshoot encryption key issues, not control user access to data. If you have data that you don't want some users to see, revisit those users' field-level security settings, record access settings, and object permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This page is about Shield Platform Encryption, not Classic Encryption. [What's the difference?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_vs_classic_encryption.htm&type=5&language=en_US)

Encryption prevents outsiders from using your Salesforce data even if they manage to access it. It's not a way to hide data from authenticated users. User permissions are the only way to control data visibility for authenticated users. Encryption at rest is about logins, not permissions.

With Shield Platform Encryption, if a user has authorization to see a given set of data, that user sees that data whether it's encrypted or not.

- Authentication means that only legitimate users can get into your system. For example, a company's Salesforce org is only for use by active employees of that company. Non-employees aren't authenticated and are barred from logging in. If a non-employee somehow accesses the data, it's useless to them because it's encrypted.
- Authorization defines which data or features an authenticated user can use. For example, a sales associate can see and use data in the Leads object, but can't see the regional forecasts, which are intended for sales managers. Both the associate and the manager are properly logged in (authenticated), but their permissions (authorization) are different. Whether the data is encrypted doesn't make any difference to them.

Data can be masked but not encrypted, or encrypted but not masked. For example, regulators often require that only the last four digits of a credit card number be visible to users. Apps typically mask the rest of the number, meaning that they replace the digits with asterisks in the UI. Without encryption, you can still read the digits that are masked if you access the database where they’re stored.

In this way, masking and encryption are different solutions for different problems. You mask data to hide it from users who are authenticated but not authorized to see that data. You encrypt data to deter someone from stealing the data, and if they do, the data is useless to the thief.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note We not only recommend masking sensitive data like credit card numbers but also encrypting it in your database.

## Runtime Masking Notification

If you use Shield Platform Encryption to encrypt fields that you masked, for some fields you can encounter two types of in-field notification instead of the masking value for a field.

- When the field is encrypted but the encryption key has been destroyed
- When either the Shield Platform Encryption or the Masking service is unavailable

If either of these situations occurs, the field shows a value according to the table.

  
| Field Type | Destroyed Key | Service Unavailable |
| --- | --- | --- |
| Email, Phone, Text, Text Area, Text Area (Long), URL | ????? | !!!!! |
| Custom Date | 08/08/1888 | 01/01/1777 |
| Custom Date/Time | 08/08/1888 12:00 PM | 01/01/1777 12:00 PM |

Notification values such as ????? and 01/01/1777 are strings reserved for masking notifications and can't be used as data values in encrypted fields. Although you're not restricted from saving a record with one of these reserved masking notification strings into an encrypted field, the field is saved with a blank value. For example, if a Date field is encrypted and you enter the value 07/07/1777, that field is empty when you save the record.