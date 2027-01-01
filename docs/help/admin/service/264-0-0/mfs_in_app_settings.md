---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89af395a468f560b838bf469eb8858f5f9241a909bedbd50aa2ff2ec7cd0770c
title: In-App Profile Settings in the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_in_app_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_in_app_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05112ec7aadf2ed85d4d29a0fc7768374de702ed1464165ef992dc909f9fcbfd
description: Click the gear icon in the top right-hand corner of the Profile tab to view pending uploads, manage linked accounts, and provide feedback to Salesforce about the app.
products:
  - Field Service
release: "264"
---
# In-App Profile Settings in the Field Service Mobile App

Click the gear icon in the top right-hand corner of the Profile tab to view pending uploads, manage linked accounts, and provide feedback to Salesforce about the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

## View pending uploads

The upload queue shows pending uploads that the app sends to your org when internet access is restored. Each upload represents individual changes to records that the user has made in the order that they made them. If an upload in the queue encounters an error, the queue pauses until the error is resolved. To delete a pending upload, swipe it left and confirm the deletion.

## Manage linked accounts

In the account management section, you can log out from your current user profile or log in with a different account.

## Give feedback

Tap the feedback button to share your feedback about the app with Salesforce. Your Salesforce admin doesn’t receive the feedback you submit.

## Advanced Settings: Clear Cached Metadata

To refresh all metadata from the server, tap **Clear Cached Metadata**. Use this action if the app is reacting slowly or behaving unexpectedly. This action doesn’t touch customer data.

When the cache is cleared, any changes that the admin made in these items are erased.

- Page, search, or compact layouts
- Fields and relationships for objects
- Field service mobile settings
- Themes
- Feature flags
- List views for inventory
- Quick actions
- Flows
- App extensions

Clearing the cache is also useful when the admin is developing a Lightning web component (LWC). Clear the cache to remove old caches and to retrieve the latest data for any changes made on the LWC.

After clearing the cache, close the app and make sure that it isn’t running in the background. For iOS devices, see instructions on [how to close an app](https://support.apple.com/en-us/109359). For Android devices, see instructions on [stopping apps working in the background](https://support.google.com/android/answer/9079646?hl=en#zippy=%2Cclose-apps).

You can then reopen the app to carry on working.

## Advanced Settings: Flow Refresh

To immediately refresh the flow metadata from the server, tap **Flow Refresh**.

## Advanced Settings: Preferred Email App

(iOS only) To choose your favorite email app to send emails, tap **Email App**, and select your preferred app.

#### See Also

- [Add a Profile Tab Background Image in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_company_profile.htm&release=264.0.0&type=5 "Add a background image to customize the Profile Tab in the Field Service Mobile App.")
- [Field Service Mobile App Limitations](https://help.salesforce.com/s/articleView?id=service.mfs_limits.htm&release=264.0.0&type=5 "Review limitations and considerations for the Field Service mobile app for Android and iOS.")