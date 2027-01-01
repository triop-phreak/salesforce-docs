---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09343eb8eccc86e5c545a655583f6f735a9dcec3880e8c8721848b6b0cbf947a
title: Considerations for Importing Contacts from a Mobile Device
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/contacts_import_contacts_from_mobile_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.contacts_import_contacts_from_mobile_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a2a1f9899855b7d8fd242fc0993af36f097f987d24d5198862f6a7e9266c44a
description: When importing contacts into Salesforce from a mobile device’s contact lists, there are a few things to be aware of.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Importing Contacts from a Mobile Device

When importing contacts into Salesforce from a mobile device’s contact lists, there are a few things to be aware of.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

- To use the Import from Device button, you need the Allow Salesforce to import Contacts from mobile device Contact lists permission.
- When importing contacts from an Android or iOS device using Salesforce into an org that has State and Country picklist fields enabled, the State field isn’t populated.
- If you have multiple mobile phone fields in your mobile device’s contact, and the Phone field in Salesforce is empty:
    - The first mobile phone field maps to the Phone field in Salesforce.
    - The second mobile phone field maps to the Mobile field in Salesforce.
- When you select emails from the mobile device, the Salesforce mobile app typically pulls the second email address location. If labels are created on the device, the integration tries to map from the local work email address to the standard contact email address in Salesforce.

#### See Also

- [Import Contacts from Mobile Device Contact Lists into Salesforce](https://help.salesforce.com/s/articleView?id=sales.contacts_import_contacts_from_mobile_devices.htm&release=264.0.0&type=5 "Sales reps can save time and eliminate typos by using the Salesforce mobile app to import contacts from mobile device contact lists into Salesforce. This feature is available only in Salesforce for Android and Salesforce for iOS.")