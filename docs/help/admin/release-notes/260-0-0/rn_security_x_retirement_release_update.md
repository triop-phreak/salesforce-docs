---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f782fe1a4ef00e0f3a0cb2ae35387671fdf41676f5cb93094d6a302e82bd643c
title: Salesforce-Managed X (Formerly Twitter) Authentication Provider Retirement (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_x_retirement_release_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_x_retirement_release_update.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8229b43edfba016bf25f5ea6dfa24f8d24437b1f6ab0f9c756f898894b58c085
description: The Salesforce-managed app for the X (formerly Twitter) authentication provider is being retired. This update breaks any single sign-on (SSO) configurations that use the Salesforce-managed X app. To avoid disruptions, create a custom X app and update your SSO configurations.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Salesforce-Managed X (Formerly Twitter) Authentication Provider Retirement (Release Update)

The Salesforce-managed app for the X (formerly Twitter) authentication provider is being retired. This update breaks any single sign-on (SSO) configurations that use the Salesforce-managed X app. To avoid disruptions, create a custom X app and update your SSO configurations.

**Where:** This change applies to Lightning Experience and Salesforce Classic (not available in all orgs) in Enterprise, Performance, Unlimited, and Developer editions.

**When:** Salesforce enforces this update in Summer ’26. To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com/), search for your instance, and click the maintenance tab.

**Why:** Some X authentication providers use an X app that Salesforce manages. With the Salesforce-managed X app, you can leave the consumer key and secret blank when you set up the authentication provider. In Spring ’24, Salesforce removed the ability to use the Salesforce-managed X app for new authentication providers, but continued to support it for existing authentication providers that were created before Spring ’24. Now, the Salesforce-managed X app is being fully retired. Instead, you must use a custom X app and specify its consumer key and secret in your authentication provider configuration. With a custom X app, you have more control over your SSO configuration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note This release update doesn’t affect authentication providers that are associated with the [X Ads for Marketing Intelligence (MI) Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-xadsemi-connector.html).

**How:** If an X authentication provider uses the Salesforce-managed app, it stops working when this release update is enforced. Users can no longer use the authentication provider to log in via SSO.

To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Salesforce-Managed X (Formerly Twitter) Authentication Provider Retirement, follow the testing and activation steps.

#### See Also

- [_Salesforce Help_: Configure an X (Formerly Twitter) Authentication Provider](https://help.salesforce.com/s/articleView?id=xcloud.sso_provider_twitter.htm&language=en_US)
- [_Knowledge Article_: Prepare for the Salesforce-Managed X (Formerly Twitter) Authentication Provider Retirement](https://help.salesforce.com/s/articleView?id=005228382&type=1&language=en_US)