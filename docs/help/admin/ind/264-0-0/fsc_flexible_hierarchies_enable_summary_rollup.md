---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2111126c928d87713ecd54afd23b0311f8c508c42ace12df4b47080dcfd3fa72
title: Enable Summary Rollup in Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_enable_summary_rollup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_enable_summary_rollup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04f4159f16d41398d010b0c02b27746f4311496491c9013d59aaf139315aa5f8
description: Turn on Flexible Hierarchies Summary Rollup to configure rollup metrics that aggregate values across a nested hierarchy to compute individual, child, and total values.
products:
  - Financial Services
release: "264"
---
# Enable Summary Rollup in Flexible Hierarchies

Turn on Flexible Hierarchies Summary Rollup to configure rollup metrics that aggregate values across a nested hierarchy to compute individual, child, and total values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d71080e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71080e68 ">To turn on Flexible Hierarchies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71080e68 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

The Flexible Hierarchies Summary Rollup feature uses Data Processing Engine definitions with Data Cloud Runtime or CRM Analytics Runtime to perform high-volume computations in the background. Enabling this feature also provides two predefined definitions that you can clone and customize according to your business requirements. Configure metric types for specific node objects so that end users can view the calculated values directly in the hierarchy context.

1. From Setup, in the Quick Find box, find, and select **Salesforce Go**.
2. On the home page, search and select **Flexible Hierarchies**.
3. Make sure that the Flexible Hierarchies is turned on, and the basic setup is completed.
4. Go to the Unlock Advanced Functionality section, and turn on Flexible Hierarchies Summary Rollup.