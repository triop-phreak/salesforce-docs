---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af151b4f70edcbf68c92e0bb3ca8aef3c36a0733077e3e667cde5c8b57152027
title: Import Contacts from Mobile Device Contact Lists into Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/contacts_import_contacts_from_mobile_devices.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.contacts_import_contacts_from_mobile_devices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d66687c04a87f8fb4c25343e5c51cffb7947fbd7b68eb4105a5eb30e420a05d3
description: Sales reps can save time and eliminate typos by using the Salesforce mobile app to import contacts from mobile device contact lists into Salesforce. This feature is available only in Salesforce for Android and Salesforce for iOS.
products:
  - Sales Cloud
release: "264"
---
# Import Contacts from Mobile Device Contact Lists into Salesforce

Sales reps can save time and eliminate typos by using the Salesforce mobile app to import contacts from mobile device contact lists into Salesforce. This feature is available only in Salesforce for Android and Salesforce for iOS.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

1. In the Salesforce mobile app, navigate to where you create contacts.
2. To open the device’s contact list, tap **Import from Device**.
3. Select a contact.
4. To associate the contact with an account in Salesforce, go to the contact record in Salesforce and add an account.

When importing contacts from a mobile device, these fields are mapped from your device’s contact to the Salesforce contact.

- Email
- Home Phone
- Mailing City
- Mailing Country
- Mailing Postal Code
- Mailing State
- Mailing Street
- Mobile
- Other Phone
- Phone

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note In some situations, mappings from the local device don’t map as expected to the Salesforce contact record.

#### See Also

- [Considerations for Importing Contacts from a Mobile Device](https://help.salesforce.com/s/articleView?id=sales.contacts_import_contacts_from_mobile_considerations.htm&release=264.0.0&type=5 "When importing contacts into Salesforce from a mobile device’s contact lists, there are a few things to be aware of.")