---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da09e842446330966c6910bf8f0bfddc443946d58e176ee700196a53d3dc699d
title: Create Resource Absence Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_create_resource_absence_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_create_resource_absence_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6eafb23591b45f370158bb4251fe14a758cbd7132d5602390b51b08fe2912f62
description: Add the types of time off and unavailability that you track for service resources, such as vacation or medical leave.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Create Resource Absence Types

Add the types of time off and unavailability that you track for service resources, such as vacation or medical leave.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12558e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12558e64 ">To create resource absence types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12558e64 ">Workforce Scheduling Admin</td>

          </tr>
        </tbody>
      </table>

A resource absence type is a picklist value on the Resource Absence object. It identifies why a service resource is unavailable so that scheduling doesn't assign appointments during that time. Add the types that match how your team records absences.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Click **Resource Absence**.
3. Click **Fields & Relationships**, and then select the **Type** field.
4. In the Type Picklist Values section, select **New**.
5. Enter each absence type on its own line. We recommend creating the following absence types: Vacation, Meeting, Training, and Medical.
6. Select **Save**.
    
    The types appear in the Type Picklist Values list and are available when you create a resource absence.