---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55772d00e1fc53a2322ead96036d2a16fb00ce2653d3ac3b1bba15ea2ee6204d
title: Auth. Provider Client Configuration URLs for Mobile Publisher Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_apple_id_config_urls.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_apple_id_config_urls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5969066d1a885bf6ec976827e97a648859ecd0a19b9675c90eedd9a53b668ba
description: When you create an Apple Auth. Provider in Salesforce for your Mobile Publisher app, Salesforce generates important client configuration URLs.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Auth. Provider Client Configuration URLs for Mobile Publisher Apps

When you create an Apple Auth. Provider in Salesforce for your Mobile Publisher app, Salesforce generates important client configuration URLs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Apple auth. provider return URLs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/apple_authprovider_return_urls.png)

## Test-Only Initialization URL

Use this URL to ensure that the third-party provider is set up correctly. The admin opens this URL in a browser, signs in to Apple, and is redirected back to Salesforce with a map of attributes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important To test your app’s SSO connection, open the Test-Only Initialization URL in a browser. When you’re redirected to the Apple Account page, sign in with your credentials. After you log in, Apple asks you to authorize your app. After you authorize your app, you’re redirected back to Salesforce.

## Single Sign-On Initialization URL

Use this URL to perform SSO into Salesforce from Apple (using Apple credentials). The user opens this URL in a browser and signs in to the third party. Apple either creates a user or updates an existing user. Then Apple signs the user into Salesforce as that user.

## Existing User Linking URL

Use this URL to link existing Salesforce users to their Apple account. The user opens this URL in a browser, signs in to Apple, logs in to Salesforce, and approves the link.

## OAuth-Only Initialization URL

Use this URL to obtain OAuth access tokens for Apple. Users must authenticate with Salesforce for the Apple service to get a token. This flow doesn’t provide for future SSO functionality.

## Callback URL

Use this URL for the endpoint that the Sign In with Apple service uses to call back to Salesforce. Apple redirects to the callback URL with information for each client configuration URL.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important You must update your app’s Apple configuration with the Callback URL. After creating the Apple authentication provider in Salesforce, return to your Services ID configuration page in Apple App Store Connect, and then update the Return URL to use the Callback URL generated in Salesforce.