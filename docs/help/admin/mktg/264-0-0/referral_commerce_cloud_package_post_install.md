---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 273ecb991b41780c4685a6cdba0e701dbaf134d21400a4e13447f84f874e03bb
title: Referral Marketing for Commerce Cartridge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_commerce_cloud_package_post_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_commerce_cloud_package_post_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f48d90105ba5b6a3a23e96674d33fad3d3762b644f20b8b5ddc2c6a705c57d7
description: The Referral Marketing cartridge contains metadata and HTML pages that allow you to configure your referral program preferences and run the program on the B2C Commerce site. The cartridge must be added to your B2C Commerce site. You can add the cartridge only to sites in which SFRA 6.1.0 is installed and Open Commerce API (OCAPI) settings is complete.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Referral Marketing for Commerce Cartridge

The Referral Marketing cartridge contains metadata and HTML pages that allow you to configure your referral program preferences and run the program on the B2C Commerce site. The cartridge must be added to your B2C Commerce site. You can add the cartridge only to sites in which SFRA 6.1.0 is installed and Open Commerce API (OCAPI) settings is complete.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

You can download the Referral Marketing for Commerce cartridge to your local system from [GitHub](https://github.com/SalesforceCommerceCloud/loyalty-management-for-commerce/tree/main).

After you add the cartridge to your local system, use a Command Line Interface (CLI) to automatically add the cartridge, or add the cartridge manually to your B2C Commerce site.

## Prerequisites for Using CLI to Add the Cartridge

- Get the compatible versions of:
    - Node.js: 14.21.3
    - npm: Version 6.14.18
- Download the [Store Front Reference Architecture (SFRA) 6.2.0](https://developer.salesforce.com/docs/commerce/sfra/guide/b2c-build-sfra.html). Rename the folder to storefront-reference-architecture.
- Move the Referral folder that you downloaded to the same folder that contains the storefront-reference-architecture folder.
- Run npm ci and npm run compile:js && npm run compile:scss && npm run compile:fonts for the SFRA folder.
- Deploy Storefront Reference Architecture Demo Sites on your instance:
    1. Navigate to **Administration** | **Site Development** | **Site Import & Export**.
    2. Select **Storefront Reference Architecture Demo Sites** and click **Import**.
    3. Click **Deploy**.
- Grant your API key access to your instance if you’re adding the cartridge manually.
    
    For more information, see the Grant your API key access to your instances section on [Salesforce Commerce Cloud CLI](https://github.com/SalesforceCommerceCloud/sfcc-ci#prerequisites).

## Automatically Add the Cartridge

1. Set up these environment variables in your B2C Commerce site:
    
     
    | Variable | Description |
    | --- | --- |
    | SFCC\_OAUTH\_CLIENT\_ID | The client ID used for authentication. The client ID is available in Account Manager. |
    | SFCC\_OAUTH\_CLIENT\_SECRET | The client secret used for authentication. The client secret is the password you created when creating your client ID. |
    | SFCC\_HOSTNAME | The alias of your sandbox. |
    | SFCC\_CODE\_VERSION | The code version for which you want to add the cartridge. You can find the code version of your site on **Adminstration** | **Code Deployment** in Account Manager. |
    | SFCC\_SITE\_IDS | The ID of the B2C Commerce site to add the cartridge to. |
2. If dw.json is available in your referral-marketing-for-commerce/src/sfcc folder, delete it.
3. On your CLI, run these commands:
    1. npm ci
    2. npm run compile:js && npm run compile:scss
    3. npm run -s deploy:auto

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_example.png)

Example For MacOS and Linux, here's an example environment variable setting:

```
export SFCC_OAUTH_CLIENT_ID=xxxxxxa1-xxx2-xxx3-xxx4-xxxxxxxxx5 && \
export SFCC_OAUTH_CLIENT_SECRET=samplepassword && \
export SFCC_HOSTNAME=sandbox-01-inside-the-realm.cloudkicks.net && \
export SFCC_CODE_VERSION=version1
export SFCC_SITE_IDS="sampleSiteID"
```

For Windows, here's an example environment variable setting:

```
set SFCC_OAUTH_CLIENT_ID=xxxxxxa1-xxx2-xxx3-xxx4-xxxxxxxxx5 && 
set SFCC_OAUTH_CLIENT_SECRET=samplepassword && 
set SFCC_HOSTNAME=sandbox-01-inside-the-realm.cloudkicks.net && 
set SFCC_CODE_VERSION=version1
set SFCC_SITE_IDS=sampleSiteID
```

## Manually Add the Cartridge

1. Ensure that dw.json is available in your referral-marketing-for-commerce/src/sfcc folder and contains these variables:
    
     
    | Variable | Description |
    | --- | --- |
    | client-id | The client ID used for authentication. The client ID is available in Account Manager. |
    | hostname | The alias of your sandbox. |
    | code-version | The code version for which you want to add the cartridge. You can find the code version of your site on **Adminstration** | **Code Deployment** in Account Manager. |
    | site-ids | Optional. The ID of the B2C Commerce site to add the cartridge to. |
    | password | The password you receive when you [generate the access key](https://help.salesforce.com/s/articleView?id=cc.b2c_access_keys_for_business_manager.htm&language=en_US) for WebDav File Access and UX Studio in Business Manager. |
    | username | The username you use to sign in to Business Manager. |
2. On your CLI, run these commands:
    1. npm ci
    2. npm run compile:js && npm run compile:scss
    3. npm run -s deploy
3. Authenticate if prompted.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_example.png)

Example Here's what a sample dw.json file looks like:

```
{
  "client-id": "xxxxxxa1-xxx2-xxx3-xxx4-xxxxxxxxx5",
  "hostname": "sandbox-01-inside-the-realm.cloudkicks.net",
  "code-version": "version1",
  "site-ids": "sampleSiteID",
  "password": "yourpwd",
  "username": "mevans@cloudkicks.net"
}
```

## View the Cartridge on the B2C Commerce Site

1. Navigate to Account Manager.
2. Click **Administration** | **Sites** | **Manage Sites**.
3. Open the site that you added the cartridge to, and then click **Settings**.

The cartridge appears in the Cartridges field.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_important.png)

Important If the cartridge isn’t available in the Cartridge field, enter plugin\_b2creferral:int\_b2creferral:int\_b2ccrmsync:app\_storefront\_base.

## Update the Web Service Credential

The cartridge adds a web service named b2ccrmsync.RefArch to your B2C Commerce site. You must [update the web service credential](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-webservices.html) with the consumer key, the consumer secret of the connected app, and the callback URL of the connected app.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_important.png)

Important When updating the web service credential, remember to replace `/success` with `/token` in the callback URL.

#### See Also

- [Salesforce B2C Commerce Cartridges](https://trailhead.salesforce.com/content/learn/modules/b2c-cartridges)