---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1ceed872f8dd69d7cc02c3d16cf0951ea3e4bb435b537e863d922514b2c8e06
title: Configure Consent Mapping from Marketing Cloud Engagement to Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mke_sync_consent_mce_mcn.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mke_sync_consent_mce_mcn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ce8f4f838665d52d290da998b4929924bab82126580766db311cf6c94ad106d
description: The next-gen marketing app uses communication subscriptions to manage list membership. To share consent between Marketing Cloud Next and Marketing Cloud Engagement, map engagement lists and publication lists to communication subscriptions for email and SMS.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure Consent Mapping from Marketing Cloud Engagement to Marketing Cloud Next

The next-gen marketing app uses communication subscriptions to manage list membership. To share consent between Marketing Cloud Next and Marketing Cloud Engagement, map engagement lists and publication lists to communication subscriptions for email and SMS.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement <strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions</td></tr></tbody></table>

Before you begin, [connect Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mke_configure_connect_mce.htm&release=264.0.0&type=5 "Start the setup process by identifying the Marketing Cloud Engagement account to connect to Marketing Cloud Next.").

After you map the lists, a subscriber's status syncs between apps each time they update their consent.

1. In the Marketing app, go to the **Consent** tab.
2. Click **Consent Mapping**.
3. Find the card for the channel you want to update, and click **Map Consent**.
    
    ![The Consent Mapping page showing channel cards for email and SMS with a Map Consent button on each card.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mktg.mke_sync_consent_mce_mcn.png)
4. If your organization uses business units, select a business unit for the mapping configuration.
5. If you selected SMS, select a **Sender Code**.
6. Select one or more engagement lists or publication lists to map.
7. Click **Add Subscription**.
8. Create a communication subscription.
9. Click **Consent Details**, and then map each engagement list to the corresponding communication subscription.
10. Optionally, edit the name of the communication subscription.
11. Click **Map Consent**.