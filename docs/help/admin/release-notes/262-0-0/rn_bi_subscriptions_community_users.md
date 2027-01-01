---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8ca4414f8875bda20447fb4420d5fc0d7ceac3daa5825e7c5e3aae0eaf09f14
title: Subscribe to Dashboard Widgets in Experience Cloud Sites (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_bi_subscriptions_community_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_subscriptions_community_users.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fa1e63be7e4afb244c01ad67a2b4eef5561f54fe3ca06e60608b843e96e31dd
description: Keep your community users informed with dashboard widget subscriptions in your Experience Cloud sites. Send automated updates to your external users via email or portal notifications based on their selected schedules and filters. CRM Analytics enforces portal profiles and sharing rules so that your community users only see authorized data.
products:
  - Cross Cloud
release: "262"
---
# Subscribe to Dashboard Widgets in Experience Cloud Sites (Beta)

Keep your community users informed with dashboard widget subscriptions in your Experience Cloud sites. Send automated updates to your external users via email or portal notifications based on their selected schedules and filters. CRM Analytics enforces portal profiles and sharing rules so that your community users only see authorized data.

**Where:** This change applies to CRM Analytics in Lightning Experience and Salesforce Classic. CRM Analytics is available in Developer Edition and for an extra cost in Enterprise, Performance, and Unlimited editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Dashboard Widget Subscriptions in Experience Cloud Sites is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**Who:** To subscribe to CRM Analytics dashboard widgets, community users need the Use Subscription Emails user permission. Depending on the type of portal user, assign one of these permission sets.

- For partner users, assign the Analytics Cloud - Wave Community Users permission set.
- For customers, assign the CRM Analytics For Community Logins or CRM Analytics For Community Members permission set.

Standard permission sets for community users don't include the Use Subscription Emails permission. To download, share, view, and subscribe to dashboard widgets in Experience Cloud sites, admins must create a custom permission set along with the required system permissions.

**How:** From Setup, in the Quick Find box, enter Analytics, and then click **Settings**. Select **Enable Subscriptions for Experience Cloud Users (Beta)**. Then, in the Experience Cloud site settings for dashboards, select **Enable Subscriptions**. To start a subscription, select **Subscribe** from a widget’s action menu.

#### See Also

- [_Salesforce Help_: Subscribe to CRM Analytics Assets in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=analytics.bi_subscriptions_for_community_users.htm&language=en_US)