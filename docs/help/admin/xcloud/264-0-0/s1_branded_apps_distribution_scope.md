---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3970347e8862db34534eb79a88e6d833d1f5808ad08f987a58134de60465abab
title: App Distribution Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/s1_branded_apps_distribution_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_distribution_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9531175ce93514b2bd9f05c94758f6d5c9202bf749877db7f4c83d0c19512dfc
description: Choose whether you want Salesforce to manage the release of your branded app, or if you want to manage the release of the app on your own.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# App Distribution Methods

Choose whether you want Salesforce to manage the release of your branded app, or if you want to manage the release of the app on your own.

Choose your App Distribution Method before choosing your App Distribution Type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Distribution Feature</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Fully Managed</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Binary Upload</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Binary Handoff</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>App Build</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce builds the app binary.</td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce builds the app binary.</td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce builds the app binary (.ipa or .aab) and delivers it to you.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Code Signing</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce handles all code signing.</td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce handles all code signing.</td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>You have full control.</strong> Your organization re-signs the app binary with your own distribution certificates and private keys.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>App Store Listing &amp; Metadata</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce manages all store listing information (screenshots, etc.).</td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce manages all store listing information (descriptions, etc.).</td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>You have full control. </strong>You submit and manage all store listing information.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Upload to App Stores</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce uploads the signed app binary to the store.</td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce uploads the signed app binary to your store account.</td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>You have full control. </strong>Your organization is responsible for uploading the re-signed binary to the app stores.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Submission for Review</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce submits the app for final review and handles the release lifecycle.</td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>You have full control. </strong>You're responsible for submitting the app for review.</td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>You have full control. </strong>You're responsible for submitting the app for review.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Release Management</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce manages the release of the app to your users after Apple/Google has approved it.</td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>You have full control.</strong> This allows you to use advanced app store features like choosing your own release schedule and performing staged rollouts.</td><td class="slds-cell-wrap" style="vertical-align:top;">You have maximum control over the entire submission and release process.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Best For...</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Organizations that are not familiar with the app stores and prefer Salesforce to handle the entire process.</td><td class="slds-cell-wrap" style="vertical-align:top;">Organizations that are familiar with the app stores and want flexibility and control over their app's store listing, release schedule, and testing of new versions..</td><td class="slds-cell-wrap" style="vertical-align:top;">Organizations with specific security protocols that mandate in-house code signing or established internal processes that require handling the final app submission themselves.</td></tr></tbody></table>

## Binary Handoff Distribution Method

If you choose Binary Handoff, Salesforce builds the application binary file (.ipa for iOS or .aab for Android) and delivers it directly to you. Your organization is then responsible for re-signing the binary with your own signing certificates and submitting the app to the Apple App Store and/or Google Play Store. This method provides the maximum level of control over the final app signing and submission process. It’s ideal for orgs with specific security protocols or established internal processes for distributing mobile applications that require them to handle the final signing and upload to the app stores themselves.

## Binary Upload Distribution Method

If you choose Binary Upload, you’re responsible for submitting App Store listing information, submitting the app for review, and releasing the app to your users. After you invite Salesforce to your App Store’s accounts and grant access to the credentials, Salesforce uploads the app to your account. Salesforce then manages your app branding assets and app updates.

This distribution method is ideal for orgs who already have apps in the app stores and are familiar with how the app stores work. You can take advantage of App Store features like staged releases.

## Fully Managed Distribution Method

If you choose Fully Managed, Salesforce builds and uploads your app to your App Store’s accounts after you grant access to the credentials. Salesforce then manages your App Store listing information, app branding assets, app updates, and releasing the app to your users.

This distribution method is ideal for orgs that aren’t familiar with the app stores and its complexities.

- **[Advantages of Binary Upload Distribution Method and Binary Handoff Distribution Methods](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_binary_adv.htm&release=264.0.0&type=5)**  
    If your org is familiar with how the app stores work, the Binary Upload Distribution Method has many advantages for managing the release of your app on your end.