---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2952244bf08643e0ccd5a57714e99dbb5e37bfb009015138232b66b20c4445f5
title: Enable Service Resource Filtering
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_enable_service_resource_filtering.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_enable_service_resource_filtering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3d3ac9518a054c32df10c7ad5ca442412feb05198862fa1058c846c88d618cc
description: Let users schedule appointments faster and with the most suitable service resources by applying service resource filters in your appointment flows. Use the Filter by Resource IDs attribute on relevant flow pages to specify a comma-separated list of service resource IDs. Salesforce Scheduler limits its search to the specified list of resources when getting service resources or service territory slots for appointments. On the service resource selection page, service resources appear in the order in which you specify them in the comma-separated list.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Enable Service Resource Filtering

Let users schedule appointments faster and with the most suitable service resources by applying service resource filters in your appointment flows. Use the Filter by Resource IDs attribute on relevant flow pages to specify a comma-separated list of service resource IDs. Salesforce Scheduler limits its search to the specified list of resources when getting service resources or service territory slots for appointments. On the service resource selection page, service resources appear in the order in which you specify them in the comma-separated list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41336e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41336e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41336e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41336e66 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41336e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

The Filter by Resource IDs attribute is available on the Select Service Resource page in outbound flows. It's also available on the Select Service Resource and Service Appointment Time page in inbound and guest flows.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Create a flow or edit an existing flow that you want to enable service resource filtering for.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Before you can edit a flow, you must deactivate it.
3. In Flow Builder, edit the flow screen with the Select Service Resource or Select Service Resource and Service Appointment Time flow screen component.
4. Select the flow screen component.
5. In the Filter by Resource IDs attribute, enter a comma-separated list of service resource IDs.
    
    The affected page shows only those service resources that are in the specified list of service resources and in the selected service territory and work type group.
6. Save your changes, and then activate the flow.