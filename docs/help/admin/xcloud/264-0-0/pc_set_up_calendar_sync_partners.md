---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d08325058f96bf62552f386a7ca5eba2bba3ef8d00e73473fe19500708ed94ab
title: Set Up Calendar Scheduler for Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_set_up_calendar_sync_partners.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_set_up_calendar_sync_partners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4de0aae169525ff8af3a3eff548b6687abcddcf9eff1fdf5ab95c3022f1dbbd2
description: Connect partner users' external calendars so that Salesforce Scheduler returns appointment times when partners are available.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Set Up Calendar Scheduler for Partners

Connect partner users' external calendars so that Salesforce Scheduler returns appointment times when partners are available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d9905e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9905e69 ">To configure Einstein Activity Capture, Experience Cloud, and Salesforce
              Scheduler</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9905e69 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

Set up the Experience Cloud site that partner users use to connect their external accounts. Identify the supported Google or Microsoft email provider and the API name of the scheduling policy that the scheduling flow uses.

Einstein Activity Capture connects each partner user's external calendar to Salesforce. Salesforce Scheduler checks the connected calendar and excludes busy times from the available appointment times that it returns.

1. Turn on Einstein Activity Capture for the supported Google or Microsoft email provider.
2. Create and activate an Einstein Activity Capture configuration for external partner users.
3. Assign the required Einstein Activity Capture permission set to each partner user.
4. Add the Connected Accounts component to the Experience Cloud site.
    
    For instructions, see [Add Connected Accounts to Your Partner Experience Cloud Site](https://help.salesforce.com/s/articleView?id=xcloud.pc_add_connected_accounts_partner_site.htm&release=264.0.0&type=5 "Add the Connected Accounts component so that partner users can authorize Google or Microsoft accounts for Einstein Activity Capture calendar sync.").
5. Configure Salesforce Scheduler to use external calendars when it calculates availability.
6. Update the scheduling flow with the API name of the scheduling policy.
7. Ask each partner user to log in to the Experience Cloud site and connect a Google or Microsoft account from the Connected Accounts component.
8. If the booking experience also shows the partner user's Salesforce calendar, give the partner user the required access to events and tasks.
9. Test the booking experience and verify that Salesforce Scheduler excludes times when the partner user has an external calendar event.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_example.png)

Example

A financial-services company schedules consultations between customers and partner advisers. Each adviser connects a work calendar through the partner site. When a customer books a consultation, Salesforce Scheduler excludes times when the adviser has an external calendar event and offers only available appointment times.

When a partner user's availability doesn't reflect external events, verify that the user connected the correct account and is included in the active Einstein Activity Capture configuration.

For more details, see [Set Up Scheduling for Guest Users](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_guest_users.htm&type=5&language=en_US), [Allow Guest Users to Access Flows](https://help.salesforce.com/s/articleView?id=experience.rss_flow_guestuser.htm&type=5&language=en_US), and [Manage Appointments with Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_overview.htm&type=5&language=en_US).