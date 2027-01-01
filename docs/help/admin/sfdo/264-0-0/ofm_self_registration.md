---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bf4fd6084028e4acccf8c384f4ac816defe313c327de5b8895164c753417ebd
title: Configure Self-Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ofm_self_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ofm_self_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29d0ffb4cbaee1d57040689814d383b25bfac225413c79cf0ac0c7991599f6a9
description: Set up self-registration if you want guest users to be able to register for an account on your portal.
products:
  - Nonprofit
release: "264"
---
# Configure Self-Registration

Set up self-registration if you want guest users to be able to register for an account on your portal.

- **[Assign the Profile](https://help.salesforce.com/s/articleView?id=sfdo.ofm_self_registration.htm&release=264.0.0&type=5)**  
    The Fundseeker Plus Login profile is included with Outbound Funds Module Fundseeker Starter Portal Template and provides baseline permission recommendations for fundseekers who have registered for an account on your fundseeker portal .
- **[Enable Self-Registration](https://help.salesforce.com/s/articleView?id=sfdo.ofm_self_registration.htm&release=264.0.0&type=5)**  
    Turn on self-registration in the Experience Cloud Administration workspace for your fundseeker portal portal.
- **[Assign Users to Account](https://help.salesforce.com/s/articleView?id=sfdo.ofm_self_registration.htm&release=264.0.0&type=5)**  
    If you use Person Accounts, skip this section.

## Assign the Profile

The Fundseeker Plus Login profile is included with Outbound Funds Module Fundseeker Starter Portal Template and provides baseline permission recommendations for fundseekers who have registered for an account on your fundseeker portal .

If you used the _Outbound Funds Module Fundseeker Starter Portal Template and Build Site_ installer, the Fundseeker Plus Login profile is already assigned. However, if you used the _Outbound Funds Module Fundseeker Starter Portal Template_ installer, you'll need to assign the Fundseeker Plus Login profile to give fundseekers access to the portal when they are logged in.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/setup.png), then click **Setup**.
2. Enter Digital Experiences in the Quick Find box, then click **All Sites**.
3. Click **Workspaces** for your site.
4. Click **Administration**.
5. Select **Members**.
6. Click **Search**, then select **All**.
7. Select **Fundseeker Plus Login**, then add it to Selected Profiles.
8. Save your work.

## Enable Self-Registration

Turn on self-registration in the Experience Cloud Administration workspace for your fundseeker portal portal.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/setup.png), then click **Setup**.
2. Enter Digital Experiences in the Quick Find box, then click **All Sites**.
3. Click **Workspaces** for your site.
4. Click **Administration**.
5. Click **Login & Registration**.
6. Select **Allow customers and partners to self-register**.

## Assign Users to Account

If you use Person Accounts, skip this section.

1. Click ![Search](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/search.png)to open Account search.
2. Enter an account name you want to associate with the registered fundseeker.
3. Click **Go!** and select the Account.
4. Save your work.

See [Enable Person Accounts](https://help.salesforce.com/articleview?id=account_person_enable.htm&type=5).