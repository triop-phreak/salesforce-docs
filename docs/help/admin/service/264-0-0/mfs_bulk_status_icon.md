---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8ed45451a9e1f3f7c12926ae4aa4ea6179adfc393be655e85b74d31714409b4
title: Show or Hide the Bulk Status Change Icon for Bundled Service Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_bulk_status_icon.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_bulk_status_icon.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63a4eae5b0c82226599341b16f5018d36652a6770ea2ae29d2d62fa4e5fe7067
description: Control the visibility of the Bulk Status Change icon for bundled Service Appointments in the Field Service mobile app to prevent data sync errors. Using a single action to manage multiple appointments can sometimes lead to synch queue problems if some appointments fail validation. Disabling this icon requires mobile workers to review and update the status of each appointment individually, which helps prevent potential sync issues.
products:
  - Field Service
release: "264"
---
# Show or Hide the Bulk Status Change Icon for Bundled Service Appointments

Control the visibility of the Bulk Status Change icon for bundled Service Appointments in the Field Service mobile app to prevent data sync errors. Using a single action to manage multiple appointments can sometimes lead to synch queue problems if some appointments fail validation. Disabling this icon requires mobile workers to review and update the status of each appointment individually, which helps prevent potential sync issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

To configure this setting, make sure that you have:

- Salesforce Field Service installed and configured
- The Bundler feature enabled
- Admin permissions to modify the Connected App setting in Salesforce Setup

Hiding the bulk status change icon for bundled Service Appointments applies globally to all mobile workers that use the Connected App for both iOS and Android. You can’t hide the icon for only a subset of users. If you disable the icon, the mobile worker must manually change the status for every bundled service appointment. There’s no alternative bulk action available in the app.

1. From Setup, in the Quick Find box, search for Connected Apps, and then select **Manage Connected Apps**.
2. Select the Connected App used for the Field Service mobile app (typically named "Salesforce Field Service" or similar).
3. Scroll down to the Custom Attributes section and click **New**.
4. Enter the following for the attribute:
5. Attribute Key: **DISABLE\_BUNDLED\_SA\_EDIT\_BUTTON**
6. Attribute Value: In the text field, enter “true”. Make sure that you wrap the value in quotation marks.
7. Click **Save**.