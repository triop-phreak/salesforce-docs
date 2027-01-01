---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9036b88d4af5b9a22c998371a6bba11d1b63dadb154c3ed9805a6976d4fdc51
title: Set Up Collaboration Among Teammates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_prepare_collaboration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_prepare_collaboration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96a55d59f3f925970c406390a2f387fcad20811c7851f8cb0c9a5c6d92596617
description: Encourage collaboration in territory plans and alignments by enabling feed tracking for Salesforce Maps. And let teammates interact directly on a map in Territory Planning.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Set Up Collaboration Among Teammates

Encourage collaboration in territory plans and alignments by enabling feed tracking for Salesforce Maps. And let teammates interact directly on a map in Territory Planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63819e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63819e69 ">To manage feed tracking:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63819e69 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>
          </tr>
        </tbody>
      </table>

If you set up Salesforce Maps in Summer ’20 or later, skip this procedure altogether because feed tracking comes enabled.

1. Confirm you have Chatter enabled.
2. From Setup, in the Quick Find box, enter Feed Tracking, and then select **Feed Tracking**.
3. Enable feed tracking for **Territory Planning Alignment** and **Territory Planning Dataset**.
    
    ![Enable feed tracking for alignment collaboration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_feed_tracking.png)