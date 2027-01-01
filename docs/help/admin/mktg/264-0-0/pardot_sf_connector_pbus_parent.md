---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7527f3d49894fef6d4dd508509bcf3326fc10085dd7fa04909311e015522baee
title: Managing Multiple Business Units
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_pbus_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_pbus_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8f564824a1910a63f3d76cc107e111fd3ffee5875797ea0a314c0d936d4a11e
description: Whether your enterprise has marketing goals based on geography or product lines, help each division focus on their own unique marketing objectives using multiple Account Engagement business units. Prospects and marketing assets are partitioned by business unit, so your divisions can market independently and still get a global view with B2B Marketing Analytics.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Managing Multiple Business Units

Whether your enterprise has marketing goals based on geography or product lines, help each division focus on their own unique marketing objectives using multiple Account Engagement business units. Prospects and marketing assets are partitioned by business unit, so your divisions can market independently and still get a global view with B2B Marketing Analytics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

Business unit features organize and report on the effectiveness of your marketing.

- Control what records sync with Marketing Data Sharing.
- Provision new business units from Salesforce using the Marketing Setup assistant.
- Get a unified view of your business units with B2B Marketing Analytics.

## General

- The ability to manage multiple business units is available only to customers who purchased or upgraded to Advanced Edition on or after February 11, 2019.
- Business unit features are available only in Account Engagement Lightning App.
- When you provision a business unit, the Salesforce connector is automatically created in a paused state. The connector user has View All Data and Modify All Data permissions for Salesforce objects that sync between systems. To prevent duplicate records and skewed reporting, limit what syncs to each business unit before you unpause the connector for the first time.
    
     
    | To Control | Use |
    | --- | --- |
    | Lead, contact, opportunity, and custom object syncing | Marketing Data Sharing (recommended), or organization-wide defaults and sharing rules |
    | Which users belong to a business unit | Salesforce User Sync and assign users to business units by public group membership, by role, or individually |
    | Which connected campaigns sync to a business unit | Campaign record types when configuring Connected Campaigns |
- A lead or contact record can sync with a prospect in one business unit. Giving multiple business units access to a lead or contact causes data conflicts and can affect sync speeds. To have a prospect in multiple business units, create duplicate records that represent the same individual and sync each record with a separate lead or contact.
- A connected campaign can sync with only one business unit.
- The Salesforce data that’s available to Account Engagement users is determined by their Salesforce permissions. The Account Engagement data that users see in Salesforce is determined by their business unit.
- You can edit the business unit name in Marketing Setup.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example Let’s say you have two business units, North America and Europe, and Kara has access only to the North America business unit. Kara’s Salesforce permissions gives access to all Salesforce leads, but she can access only to the prospects in the North America business unit.

## Switching Between Business Units

Some users, such as admins and marketing managers, can switch between business units to manage assets, records, and settings..

**Using the Business Unit Switcher**

The current business unit name is displayed on the Account Engagement Dashboard tab. When the user logs in to Salesforce, they’re logged in to the last business unit they worked in.

To switch between business units, navigate to the Account Engagement Settings tab in Account Engagement Lightning App, and then select a business unit from the dropdown.

![Image of the account dropdown in the settings page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_account_switcher_v1.png)

To switch between business units, users must have:

- User Sync enabled and a verified v2 Salesforce connector.
- Access to Account Engagement Lightning App.
- A user record in each business unit, all connected to the same Salesforce org. Each user record must be connected to the same Salesforce user.

**What’s Affected By the Business Unit Switcher**

When you switch between business units, Account Engagement components show the data and assets from only your current business unit. Pages without these components, such as a campaign list view, aren’t affected when you switch business units.

Account Engagement Lightning App pages show only the records and assets from only the current business unit. For example, the Prospects page shows only the prospect records associated with the current business unit. On Leads, Contacts, Campaigns, and Reports pages, switching business units affects only the Account Engagement Visualforce pages and Lightning Actions and components on those pages.

If your page layouts include Visualforce pages or Lightning Actions from the Account Engagement managed package, pages show and interact with data from only the current business unit.

- The following lead and contact Visualforce pages show only the activities and lists related to the current business unit.
    - AddToPardotList
    - EngageCampaignsContactRecord
    - EngageCampaignsLeadRecord
    - Marketing Action Summary Contact
    - Marketing Action Summary Lead
    - Pardot Activities
    - Pardot List Membership
    - Pardot Social Data
    - SendPardotEmailContact
    - SendPardotEmailLead
- The following Lightning Actions and components show and interact with only the data related to the current business unit.
    - Send Engage Email (shows related templates)
    - Add to Nurture Lightning (shows related lists)
    - Send to Pardot (sends related leads and contacts)
    - Send Pardot Email (shows related templates)
    - Engagement History related lists and Lightning component (shows related activities)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_tip.png)

Tip Prefer a PDF? Download the [Multiple Business Units Implementation Guide (PDF)](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/pardot_pbus_implementation_guide.pdf)

#### See Also

- [Enable Account Engagement in Salesforce](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_setup_assistant.htm&release=264.0.0&type=5 "A Salesforce admin must enable new business units and appoint an Account Engagement admin. If you have multiple business units, appoint an Account Engagement admin to each unit.")
- [Configure Marketing Data Sharing Rules](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_selective_sync_config.htm&release=264.0.0&type=5 "Use Marketing Data Sharing rules to sync a subset of leads, contacts, opportunities, and custom objects.")
- [Visitor Tracking for Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_tracker_domain_parent.htm&release=264.0.0&type=5 "To collect activity data and give visitors a seamless experience, set up tracker domains and add Account Engagement tracking code to your web pages. When you create marketing assets, you can choose which tracker domain you want to use for vanity URLs and link rewriting.")
- [Connect Account Engagement and Salesforce Campaigns](https://help.salesforce.com/s/articleView?id=sales.campaigns_pardot_alignment_parent.htm&language=en_US)