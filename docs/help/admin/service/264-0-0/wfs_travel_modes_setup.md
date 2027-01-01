---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 471efd6c248243c89575917d87127b458be749f62d517527382639db71fb8da1
title: Set Up Travel Modes for Workforce Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_travel_modes_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_travel_modes_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 313548b0aa40f1ace886742d8d2fb1c73167f104df445b4da7f7ef1604e67275
description: Travel modes let Workforce Scheduling dispatchers schedule appointments based on a service resource’s preferred mode of transportation, such as driving, walking, or cycling. Set up travel modes, create the modes for your service resources, and assign them to a service territory or service territory member. Point-to-point predictive routing is always applied when scheduling appointments. Travel modes is applicable to field work only.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Set Up Travel Modes for Workforce Scheduling

Travel modes let Workforce Scheduling dispatchers schedule appointments based on a service resource’s preferred mode of transportation, such as driving, walking, or cycling. Set up travel modes, create the modes for your service resources, and assign them to a service territory or service territory member. Point-to-point predictive routing is always applied when scheduling appointments. Travel modes is applicable to field work only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31580e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31580e67 ">To configure Workforce Scheduling travel modes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31580e67 ">Workforce Scheduling Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31580e67 ">To view travel modes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31580e67 ">Read on travel modes</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31580e67 ">To create, update, or delete travel modes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31580e67 ">Edit on travel modes</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31580e67 ">To assign a travel mode to a service territory or service territory
              member:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31580e67 ">Edit on service territory and/or service territory member</td>

          </tr>
        </tbody>
      </table>

Optimization services with different travel modes enhance predictive travel by providing more accurate travel time predictions and improving the completion rate of service appointments. By leveraging different types of travel modes, admins define the travel mode per territory, per primary service territory member, or both, to reflect transportation type (car, light truck, heavy truck, bicycle, or walking), the use of toll roads, and hazmat considerations.

Travel mode can’t be assigned to a secondary service territory member.

All Limits and Limitations for Scheduling and Optimization apply to travel modes.

Configure your Travel Modes settings.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**. Next, click **Service Territory** or **Service Territory Member**, and then scroll to the Page Layouts section.
2. Click **Page Layouts**, and then click **WFS Service Territory Layout** or **WFS Service Territory Member Layout**.
3. Click **Edit**, drag the **Travel Modes** field to the page layout, and then save your changes.

#### See Also

- [Configure Routing and Travel for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_routing_travel_config.htm&release=264.0.0&type=5 "Workforce Scheduling routing calculates travel times to determine the best route for mobile workers traveling to field appointments. This way, your team can work efficiently and maintain service levels. Accurate routing is essential for optimal scheduling because it provides more accurate travel time predictions so that mobile workers can complete more jobs in less time. This improved accuracy reduces travel costs and improves customer satisfaction by ensuring timely arrivals. Set your travel preferences and travel mode so that scheduling reflects your organization’s routing decisions. Routing and travel time calculations are relevant to field appointments only.")