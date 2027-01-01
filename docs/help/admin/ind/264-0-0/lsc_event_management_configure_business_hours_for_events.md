---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47c9f5130130b6787598bf4651508814320a254d8c23f4642353fb1f9327780c
title: Configure Business Hours for Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_configure_business_hours_for_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_business_hours_for_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1f8ba075dbfa6f61c1af2620d12f260aef947e795c8958c1b4a3e30b34c4c6e
description: As a prerequisite, set up business hours for your organization. You can choose to create standard business hours or custom ones that are specific to your unique requirements.
products:
  - Life Sciences
release: "264"
---
# Configure Business Hours for Events

As a prerequisite, set up business hours for your organization. You can choose to create standard business hours or custom ones that are specific to your unique requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d188799e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d188799e64 ">To configure Admin Console settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d188799e64 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

To add custom business hours, first [create the Business Hours record](https://help.salesforce.com/s/articleView?id=service.customize_supporthours.htm&type=5&language=en_US), and then configure the managed event business hours for Planner setting in the Admin Console.

1. From the App Launcher, find and select **Admin Console**.
2. Select the Planner tile.
3. In Planner Settings, navigate to the Business Hours section.
4. To add custom business hours, in Managed event business hours for Planner, select the record you created for custom business hours.
5. Save your changes.

#### See Also

- [Calendar](https://help.salesforce.com/s/articleView?id=ind.lsc_calendar_setup.htm&release=264.0.0&type=5 "Help your sales teams visualize and prioritize key activities, including visits, time off territory, managed events, non-customer facing general events, and assessment tasks. Schedule activities with the best time suggestions to avoid conflicts and create optimized daily plans. Users can save sets of visits as routines and access team member's schedules. With Life Sciences Customer Engagement Calendar, users easily identify different types of activities alongside their key information and status.")