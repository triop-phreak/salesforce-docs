---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a63861e6c0ae25c73242a92646cd5e2e4c36a722e500e13887dddbb20df69256
title: Set Up Availability Calculations in Field Service Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_work_capacity_setup_calculations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_work_capacity_setup_calculations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d96c23ea9934fcad7b89ca9c71446f95ceb32c96aec96cc91221995756cab9f
description: Configure the availability calculations.
products:
  - Field Service
release: "264"
---
# Set Up Availability Calculations in Field Service Settings

Configure the availability calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d158477e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158477e38 ">To set up Work Capacity Availability:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158477e38 ">Admin on Field Service</td>

          </tr>
        </tbody>
      </table>

1. Make sure that all capacity limit remote sites are active.
    1. From Setup, in the Quick Find box, enter Security, and then select **Remote Site Settings**.
        
        A list of all registered remote sites is shown.
    2. Make sure all remote sites whose name starts with FSL CapacityLimit are active.
2. From Setup, in the Quick Find box, enter Field Service Settings, and then select **Field Service Settings**.
3. Under **Availability Considerations**:
    1. To always include overtime as available time, select **Include Overtime**.
    2. Choose whether to include only primary members or both primary and secondary members of the service territory. If you consider secondary members, their time isn’t exclusively available for the selected service territory.