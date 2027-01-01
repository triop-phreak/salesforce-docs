---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7eb8c147139fde2cad2835e3be80a26559abbc568e3fca269de4315046936f39
title: External Client Apps (ECA) in Mobile Publisher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_set_up_eca.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_set_up_eca.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 296a918d5be350fb837629d5a70baf6f02790d91239a024f5577d709ba29a865
description: External client apps (ECAs) handle the OAuth and authentication layer for your branded Mobile Publisher app. Mobile Publisher creates and manages a restricted ECA for you, so you set up the app in the right order instead of building the ECA by hand.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# External Client Apps (ECA) in Mobile Publisher

External client apps (ECAs) handle the OAuth and authentication layer for your branded Mobile Publisher app. Mobile Publisher creates and manages a restricted ECA for you, so you set up the app in the right order instead of building the ECA by hand.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

An external client app (ECA) is how Mobile Publisher handles the OAuth and authentication layer for your branded mobile app. Mobile Publisher creates and manages the ECA for you, so you don't build it by hand.

## Before You Start

Mobile Publisher uses a managed ECA. A managed ECA has defaulted and restricted settings, so you can't accidentally change something that breaks your mobile app. A managed ECA is different from a standard ECA that you create in **Set Up** | **External Client App Manager** for general integrations.

Don't create your ECA in the External Client App Manager in Setup. Create your ECA in Mobile Publisher instead.

## The Setup Flow

Set up these pieces in order. The order matters because of the client key dependency described after the steps.

1. **Set up the mobile app.** Configure the app's store presence: name, icons, colors, bundle ID (Customer Store Identifier), and authorized domains.
2. **Set up the ECA.** Mobile Publisher creates the managed ECA for your app. Fill in a few fields and deploy it. See [Set Up a New External Client App (ECA) in Mobile Publisher](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_eca_create.htm&release=264.0.0&type=5 "Start setting up an external client app (ECA) for your mobile app after completing the Set Up the Mobile App step in Mobile Publisher. Don’t create your external client app in the External Client App manager (accessed through Setup). Create your ECA in Mobile Publisher instead. Mobile Publisher creates a managed ECA for your app. A managed ECA has defaulted and restricted settings that keep your mobile app working, so some fields you'd see on a standard ECA aren't editable here.").
3. **Deploy the ECA.** The first deployment must go to production. After the first deployment, you can deploy to a sandbox for testing.
4. **Request and download the binary.** Mobile Publisher builds the app binary and hands it to you to sign and distribute.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important The ECA must be deployed to production before you can request a binary. The mobile app and the ECA share a client key that's generated when the ECA is deployed to production. That key is embedded in the app at build time, so there's no binary to request until the ECA exists in production.

## What You Can and Can't Change

After you deploy an ECA, Mobile Publisher locks some settings and lets you change others without a new version. Know which is which before you edit an ECA.

- **OAuth scopes are managed automatically.** You don't configure them. There's nothing to set and nothing to adjust when you deploy to a sandbox.
- **Policy changes apply immediately.** Lock screen policies, OAuth policies, and custom attributes take effect without creating a new ECA version or redeploying. Change a policy in a sandbox to test it, then apply the same change to production. See [Set Policy Configurations for External Client Apps in Mobile Publisher](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_policy_config.htm&release=264.0.0&type=5 "Policy configurations for your external client apps include lock screen policies, OAuth policies, and any custom attributes you want to add to your app. Policy configurations apply to the deployed version of the ECA. You can change policy configurations without creating a new ECA version. Policy changes take effect immediately. You don't need to redeploy or create a new ECA version. You can change a policy in a sandbox to test it, then make the same change in production.").
- **Name and icon changes need a new version.** To change the ECA's name or icon, create and deploy a new version. See [Manage External Client App Versions in Mobile Publisher](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_eca_manage_versions.htm&release=264.0.0&type=5 "After you set up your external client app, you can see its settings in the External Client App Settings tab.").

- **[Create an External Client App (ECA) in Mobile Publisher](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_eca_create.htm&release=264.0.0&type=5)**  
    Start setting up an external client app (ECA) for your mobile app after completing the Set Up the Mobile App step in Mobile Publisher. Don’t create your external client app in the External Client App manager (accessed through Setup). Create your ECA in Mobile Publisher instead. Mobile Publisher creates a managed ECA for your app. A managed ECA has defaulted and restricted settings that keep your mobile app working, so some fields you'd see on a standard ECA aren't editable here.
- **[Set Policy Configurations for External Client Apps in Mobile Publisher](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_policy_config.htm&release=264.0.0&type=5)**  
    Policy configurations for your external client apps include lock screen policies, OAuth policies, and any custom attributes you want to add to your app. Policy configurations apply to the deployed version of the ECA. You can change policy configurations without creating a new ECA version. Policy changes take effect immediately. You don't need to redeploy or create a new ECA version. You can change a policy in a sandbox to test it, then make the same change in production.
- **[Manage External Client App Versions in Mobile Publisher](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_eca_manage_versions.htm&release=264.0.0&type=5)**  
    After you set up your external client app, you can see its settings in the External Client App Settings tab.