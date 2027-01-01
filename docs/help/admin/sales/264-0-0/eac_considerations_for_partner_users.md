---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03afbee277d52f45a5fe269271c26fc9bd60d753c220f9458a9d2e963d994710
title: Setup Considerations for Einstein Activity Capture for Partner Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eac_considerations_for_partner_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eac_considerations_for_partner_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18da2b2c66569e3fa441cf19e0dada183579b780d02f7119abc2fe0a92e13e86
description: Before setting up Einstein Activity Capture for partner users, review requirements, limitations, and other information about how it works.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Setup Considerations for Einstein Activity Capture for Partner Portal Users

Before setting up Einstein Activity Capture for partner users, review requirements, limitations, and other information about how it works.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong> with PartnerEAC add-on license</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with PartnerEAC add-on license</td></tr></tbody></table>

- Einstein Activity Capture support for partner users is intended for external calendar integration with Salesforce Scheduler. It doesn’t provide partner users with the standard Einstein Activity Capture email and calendar capture features.
- Partner users connect their external calendar accounts from the partner portal, not from the Einstein Activity Capture connection experience in Salesforce.
- To connect an external calendar account, a partner user needs the PartnerEAC add-on license and the PartnerEACUser permission set.
- Add partner users only to an Einstein Activity Capture configuration created for partner users. You can’t assign internal Einstein Activity Capture users to a partner configuration, and you can’t assign partner users to a standard configuration.
- You can’t convert a partner configuration to an internal Einstein Activity Capture configuration, or vice versa. To change configuration types, create a configuration of the required type.
- In partner configurations, email capture and calendar event capture are always turned off. You can’t change these settings.
- Connecting a partner user’s account authorizes Salesforce to access the external calendar provider and securely maintain the user’s OAuth credentials. It doesn’t cause Einstein Activity Capture to crawl or capture the user’s email or calendar data.
- Einstein Activity Capture maintains the OAuth connection, including refreshing the access token when possible. If a user revokes access from Google or Microsoft, reconnect the account from the partner portal.
- Partner users view connection errors and other connection statuses in the partner portal. They don’t use the standard Einstein Activity Capture connection-status experience in Salesforce.
- Einstein Activity Capture supports connections to Google Calendar and Microsoft 365. Microsoft Exchange isn’t supported.
- Einstein Activity Capture configuration for partner portal users only supports user-level authentication.

#### See Also

- [Give Partner Portal Users Access to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.eac_access_to_partner_users.htm&release=264.0.0&type=5 "To ensure that partner users can securely connect their external calendars and prevent access issues, assign them the right permission set.")
- [Configure Einstein Activity Capture for Partner Portal Users](https://help.salesforce.com/s/articleView?id=sales.eac_configure_eac_for_partner_users.htm&release=264.0.0&type=5 "Configure Einstein Activity Capture so partner portal users can connect their external calendars for appointment scheduling.")
- [Set Up Einstein Activity Capture for Partner Portal Users](https://help.salesforce.com/s/articleView?id=sales.eac_setup_partner_users.htm&release=264.0.0&type=5 "Partner portal users can now connect their Google or Microsoft Office 365 calendars to Salesforce with Einstein Activity Capture. Before you begin the setup process, review the limitations, supported environments, and all the considerations.")
- [Calendar Sync for Partners](https://help.salesforce.com/s/articleView?id=xcloud.pc_calendar_sync_partners.htm&type=5&language=en_US)