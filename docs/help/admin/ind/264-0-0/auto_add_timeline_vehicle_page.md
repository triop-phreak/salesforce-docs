---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be9810a7db28764087babc1d095c244fa38b83c7d70f2c7250d07eb317628a5f
title: Add Timelines to a Vehicle Record in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_add_timeline_vehicle_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_add_timeline_vehicle_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40ac076450efe9bd7e21f1809998f688f5742c8482ef79ae337a5acda38f825f
description: Add the Timeline component to a Vehicle record page to create a chronological view of events and activities derived from warranties, stakeholder information, asset-related information, and more. If you have multiple Vehicle page layouts for different users, such as dealers, service agents, and sales executives, make sure that you add relevant timelines to the page layouts. For example, if you create a timeline that shows information about warranties, recalls, and services, you can add the timeline to the Vehicle page layout for the service technician and service dealer profiles.
products:
  - Automotive
release: "264"
---
# Add Timelines to a Vehicle Record in Automotive Cloud

Add the Timeline component to a Vehicle record page to create a chronological view of events and activities derived from warranties, stakeholder information, asset-related information, and more. If you have multiple Vehicle page layouts for different users, such as dealers, service agents, and sales executives, make sure that you add relevant timelines to the page layouts. For example, if you create a timeline that shows information about warranties, recalls, and services, you can add the timeline to the Vehicle page layout for the service technician and service dealer profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72117e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72117e63 ">To configure and customize Timeline:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72117e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. On a Vehicle record page, from Setup, select **Edit Page**.
2. Drag the Timeline component onto the editable content area.
3. To select the timeline configurations to make available, in the component properties panel, click **Select**.
    
    Only active timeline configurations are available for selection.
4. In the Timeline window, select the required configurations, and then click **OK**.
    
    You can select up to five timeline configurations.
5. Save and activate your changes.

![Timeline component added to Vehicle page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_setup_timeline_vehicle_page.png)

Based on the type of access you grant, users can create and edit timeline events directly from the component without leaving the Vehicle record page.

#### See Also

- [_Salesforce Help_: Add and Edit Timeline Records on Vehicle](https://help.salesforce.com/s/articleView?id=ind.auto_timeline_user_vehicle.htm&release=264.0.0&type=5 "View records and key activities associated with a vehicle on a Timeline. You can add and edit records without losing the context of the vehicle and you can sort and filter past and upcoming events by time and event type. You can also switch between multiple timelines. You can view up to 2000 records on a single timeline.")