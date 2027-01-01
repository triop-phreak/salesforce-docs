---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6337f6cfe419b003fc1617b49e0abdf120123cd46e33198a9bfde9e6cb29f1b6
title: Set Up Salesforce Calendar in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_setup_sf_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_setup_sf_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08e9343bdb4e10bc8b8631b2999ed89b089bac579cf7d3399a8b770b9eacf36e
description: Set up Salesforce Calendar so that compliance officers can schedule visits for inspectors and case workers, who can manage visits as calendar events.
products:
  - Public Sector
release: "264"
---
# Set Up Salesforce Calendar in Public Sector

Set up Salesforce Calendar so that compliance officers can schedule visits for inspectors and case workers, who can manage visits as calendar events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84427e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84427e65 ">To enable Visit Calendar Settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84427e65 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84427e65 ">To add user lists to Calendar views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84427e65 ">Customize Application AND Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84427e65 ">To create custom list views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84427e65 ">Create and Customize List Views</td>

          </tr>
        </tbody>
      </table>

## Enable Calendar Visits in Public Sector

Turn on visits for Salesforce Calendar so that compliance officers, inspectors, and case workers can use Calendar to schedule and manage visits as calendar events.

1. From Setup, in the Quick Find box, enter Visit Settings, and then select **Visit Calendar Settings**.
2. Enable **Add Visits to Salesforce Calendar**.

## Add User Lists to Calendar Views in Public Sector

Set up user lists that compliance officers can use to check the availability of inspectors and case workers before assigning them visits.

1. From Setup, in the Quick Find box, enter Activity Settings, and then select **Activity Settings**.
2. Select **Add user lists to calendar views in Lightning Experience**.
3. Click **Submit**.

## Create User List Views for Calendars

Create user lists to see team calendars for better visibility into who is assigned visits.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click **Create New View**.
3. Enter a view name, specify filter criteria, and select fields to display.
4. Save your changes.