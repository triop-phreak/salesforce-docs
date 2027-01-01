---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6be1bdc236f5cd153ce3ab0aad8d66fabc3fb25ba89a71d0bd658de87d824e6d
title: Salesforce-Managed X (Formerly Twitter) Authentication Provider Retirement (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_twitter_provider_retirement.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_twitter_provider_retirement.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d363df8f150d1e2093b9ce8ea294a026d09505c2f3464f724eb9a5f210a1d3c9
description: The Salesforce-managed app for the X (formerly Twitter) authentication provider is being retired. This update breaks any single sign-on (SSO) configurations that use the Salesforce-managed X app. To avoid disruptions, create a custom X app and update your SSO configurations.
products:
  - Cross Cloud
release: "262"
---
# Salesforce-Managed X (Formerly Twitter) Authentication Provider Retirement (Release Update)

The Salesforce-managed app for the X (formerly Twitter) authentication provider is being retired. This update breaks any single sign-on (SSO) configurations that use the Salesforce-managed X app. To avoid disruptions, create a custom X app and update your SSO configurations.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions.

**When:** Salesforce enforces this update in Summer ’26. To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com/), search for your instance, and click the maintenance tab.

**Why:** Some X authentication providers use an X app that Salesforce manages. With the Salesforce-managed X app, you can leave the consumer key and secret blank when you set up the authentication provider. In Spring ’24, Salesforce removed the ability to use the Salesforce-managed X app for new authentication providers, but continued to support it for existing authentication providers that were created before Spring ’24.

Now, the Salesforce-managed X app is being fully retired. Instead, you must use a custom X app and specify its consumer key and secret in your authentication provider configuration. With a custom X app, you have more control over your SSO configuration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Note This release update doesn’t affect authentication providers that are associated with the [X Ads for Marketing Intelligence (MI) Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-xadsemi-connector.html).

**How:** If an X authentication provider uses the Salesforce-managed app, it stops working when this release update is enforced. Users can no longer use the authentication provider to log in via SSO.

To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Salesforce-Managed X (Formerly Twitter) Authentication Provider Retirement, follow the testing and activation steps.

#### See Also

- [_Salesforce Help_: Configure an X (Formerly Twitter) Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_twitter.htm&language=en_US)
- [_Knowledge Article_: Prepare for the Salesforce-Managed X (Formerly Twitter) Authentication Provider Retirement](https://help.salesforce.com/s/articleView?id=005228382&type=1&language=en_US)