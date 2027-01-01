---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56f8f8b175f138b83b46c3459310de97931fc17d006b14b97bfd1449c67d69f6
title: Plan Your App Distribution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_distribution_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bffd38049a5ba0d765dfc09bfe7fcb9c5060d0f7bd1ba0666b4a40a50865fe6e
description: Before you set up your branded app, decide how Salesforce manages the release process and who your app is available to. These two decisions (your distribution method and your distribution type) shape every step of your setup.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Plan Your App Distribution

Before you set up your branded app, decide how Salesforce manages the release process and who your app is available to. These two decisions (your distribution method and your distribution type) shape every step of your setup.

Setting up distribution involves two choices that you make before you begin:

- **Distribution method**: Whether Salesforce handles the entire process, you manage key steps yourself, or Salesforce delivers the app binary for you to sign and submit.
- **Distribution type**: Whether your app is publicly available on the Apple App Store or Google Play, or privately distributed only to users within your organization.

## Step 1: Select a Distribution Method

Your distribution method determines how much of the build, signing, and submission process Salesforce handles on your behalf. Select based on your organization's familiarity with the app stores and how much control you want over releases.

## Binary Handoff Distribution Method

If you choose [Binary Handoff](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_create_bh_project.htm&release=264.0.0&type=5 "Use the binary handoff distribution method to have Salesforce build your app and provide you with the binary file (.ipa or .aab) for manual signing and distribution. This method is ideal for organizations with security protocols that require in-house code signing or specific internal distribution processes. Use the binary handoff distribution when you’re certain you don’t want to change the distribution method, because you can't change it to fully managed or binary upload."), Salesforce builds the application binary file (.ipa for iOS or .aab for Android) and delivers it directly to you. Your organization is then responsible for re-signing the binary with your own signing certificates and submitting the app to the Apple App Store and/or Google Play Store. This method provides the maximum level of control over the final app signing and submission process. It’s ideal for orgs with specific security protocols or established internal processes for distributing mobile applications that require them to handle the final signing and upload to the app stores themselves.

## Binary Upload Distribution Method

If you choose Binary Upload, you’re responsible for submitting App Store listing information, submitting the app for review, and releasing the app to your users. After you invite Salesforce to your App Store’s accounts and grant access to the credentials, Salesforce uploads the app to your account. Salesforce then manages your app branding assets and app updates.

This distribution method is ideal for orgs who already have apps in the app stores and are familiar with how the app stores work. You can take advantage of App Store features like staged releases.

## Fully Managed Distribution Method

If you choose Fully Managed, Salesforce builds and uploads your app to your App Store’s accounts after you grant access to the credentials. Salesforce then manages your App Store listing information, app branding assets, app updates, and releasing the app to your users.

This distribution method is ideal for orgs that aren’t familiar with the app stores and its complexities.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:21.052631578947366%"> <col style="width:26.31578947368421%"> <col style="width:26.31578947368421%"> <col style="width:26.31578947368421%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Distribution Feature</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Fully Managed</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Binary Upload</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Binary Handoff</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Best For</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Organizations not familiar with the app stores that prefer Salesforce to handle the entire process.</td><td class="slds-cell-wrap" style="vertical-align:top;">Organizations familiar with the app stores that want flexibility and control over their app's store listing, release schedule, and testing of new versions.</td><td class="slds-cell-wrap" style="vertical-align:top;">Organizations with in-house Apple and Google expertise, specific security protocols requiring internal code signing, or established processes for manual app submission and prior mobile app management.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>App Build</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce builds the app binary.</td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce builds the app binary.</td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce builds the app binary (.ipa or .aab) and delivers it to you.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Code Signing</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce handles all code signing.</td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce handles all code signing.</td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>You have full control.</strong> Your organization re-signs the app binary with your own distribution certificates and private keys.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>App Store Listing &amp; Metadata</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce manages all store listing information (screenshots, descriptions, etc.).</td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce manages all store listing information (descriptions, etc.).</td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>You have full control.</strong> You submit and manage all store listing information.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Upload to App Stores</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce uploads the signed app binary to the store.</td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce uploads the signed app binary to your store account.</td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>You have full control.</strong> Your organization is responsible for uploading the re-signed binary to the app stores.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Submission for Review</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce submits the app for final review and handles the release lifecycle.</td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>You have full control.</strong> You're responsible for submitting the app for review.</td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>You have full control.</strong> You're responsible for submitting the app for review.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Release Management</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce manages the release to your users after Apple or Google approval.</td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>You have full control.</strong> Use advanced app store features like choosing your own release schedule and performing staged rollouts.</td><td class="slds-cell-wrap" style="vertical-align:top;">You have maximum control over the entire submission and release process.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note If you choose Binary Handoff, you don't also choose a distribution type. Salesforce delivers the app binary directly to you, and your organization handles signing and submission. See [Set Up a Binary Handoff Project](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_create_bh_project.htm&release=264.0.0&type=5 "Use the binary handoff distribution method to have Salesforce build your app and provide you with the binary file (.ipa or .aab) for manual signing and distribution. This method is ideal for organizations with security protocols that require in-house code signing or specific internal distribution processes. Use the binary handoff distribution when you’re certain you don’t want to change the distribution method, because you can't change it to fully managed or binary upload.").

## Step 2: Choose a Distribution Type

If you choose Fully Managed or Binary Upload, you also choose a distribution type: public or private. Your distribution type determines who can find and install your branded app.

- **Public distribution**: Your app is listed on the public Apple App Store or Google Play Store. Any user can search for and download it.
- **Private distribution**: Your app is available only to users within your organization. On iOS, distribution is managed through Apple Business Manager (ABM). On Android, it's managed through Managed Google Play.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note You receive a beta version of your app for pre-release testing regardless of whether you choose public or private distribution, with one exception: Salesforce doesn't provide a beta app for Android private distribution. You're responsible for distributing pre-release versions to trusted test users. Additionally, the beta status label in Google Play Console for Android private apps is misleading — it isn't related to pre-release testing. To make your app available for testing, the app must be in live status.

The following table summarizes the account and access requirements for each combination of platform and distribution type when using the Fully Managed or Binary Upload distribution methods.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Distribution Type Requirements by Platform">
        <caption>Distribution Type Requirements by Platform</caption>
        <colgroup>
          <col style="width:25%">
          <col style="width:37.5%">
          <col style="width:37.5%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8962e307">Platform</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8962e310">Private Distribution</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8962e313">Public Distribution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d8962e307 ">Android</td>

            <td data-label="Private Distribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d8962e310 ">
              <ul>
                <li>Customer developer account: Required</li>

                <li>App distribution: Customer-Managed Google Play for Work (customer is
                  responsible for beta testing)</li>

                <li>Salesforce access to developer account: Required</li>

              </ul>
            </td>

            <td data-label="Public Distribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d8962e313 ">
              <ul>
                <li>Customer developer account: Required</li>

                <li>App distribution: Customer public Google Play account</li>

                <li>Salesforce access to developer account: Required</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Platform" class="slds-cell-wrap" style="vertical-align:top;" headers="d8962e307 ">iOS</td>

            <td data-label="Private Distribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d8962e310 ">
              <ul>
                <li>Customer developer account: Required</li>

                <li>App distribution: Customer-Managed Private on App Store account</li>

                <li>Salesforce access to developer account: Required</li>

              </ul>
            </td>

            <td data-label="Public Distribution" class="slds-cell-wrap" style="vertical-align:top;" headers="d8962e313 ">
              <ul>
                <li>Customer developer account: Required</li>

                <li>App distribution: Customer public App Store account</li>

                <li>Salesforce access to developer account: Required</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## iOS Distribution Guidelines

Apple's distribution policies strictly define which distribution type you must use based on your app's audience:

- Business to Consumer (B2C) apps must use **public distribution** on the public App Store.
- Business to Business (B2B) and Business to Employee (B2E) apps must use **private distribution** through Apple Business Manager (ABM).
- You need a separate Apple Business Manager (ABM) ID for each country where you want to privately distribute your app. For example, distributing in India requires a valid ABM ID for India.
- If you change the distribution type for an existing live app, you can't reuse the same app name. For example, switching a live app from private to public distribution requires a new app name. See the [App Store guidelines](https://developer.apple.com/business/distribute/) for more information.

## Android Distribution Guidelines

Google Play offers more flexibility than Apple in matching distribution type to audience:

- B2C, B2B, and B2E apps can use either public or private distribution based on your use case.
- You can switch an existing app between distribution channels — from private to public or from public to private — at any time.
- For private distribution, you must use a G-Suite account with your organization's domain. App access is limited to users in that G-Suite organization. For example, if your organization is AYZ Inc., use a G-Suite tied to that domain. Your Google Play Store admin can review Google's Mobile Device Management (MDM) and Enterprise Mobility Management (EMM) documentation, or contact your EMM provider for details.
- There's no beta app for Android private distribution. If you don't use G-Suite and Google for Work, see [Distribute private apps](https://support.google.com/work/android/answer/9495634?hl=en) in Google Play Help.

- **[Advantages of Binary Upload and Binary Handoff Distribution Methods](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_distribution_binary_adv.htm&release=264.0.0&type=5)**  
    If your org is familiar with how the app stores work, the Binary Upload and Binary Handoff Distribution Methods have many advantages for managing the release of your app on your end.