---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38b19abf57167a14ae8e0cf1f8ac4ed9a270b1c60410a504083b45d3fee64211
title: Set Up a Process for Alignment Approvals and Publishing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_prepare_approval_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_prepare_approval_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfc1d3f045f39f0e2156d3d47df193a1eaf631b597db6e8456806088f95e7d07
description: Specify who can approve changes to alignments, and in which sequence they can approve them. And specify who can publish those approved alignments in Territory Planning.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Set Up a Process for Alignment Approvals and Publishing

Specify who can approve changes to alignments, and in which sequence they can approve them. And specify who can publish those approved alignments in Territory Planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10389e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10389e77 ">To manage Territory Planning options in the Salesforce Maps package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10389e77 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Click **Configure** next to the Salesforce Maps package.
3. Under Territory Planning, click **Alignment Approval**, and then turn on **Alignment Approval**.
4. Select the method that you want to use for alignment approvals.
    
    For example, to apply the principle of least privilege and enforce a sequence of approvals based on a hierarchy that you established using a Salesforce approval process, select **Salesforce**. Or to give specific users access to all alignments and grant those users approval rights regardless of order, select **Territory Planning**.
    
    ![Alignment approval method set to Territory Plannd and who can approve](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/salesforce_maps_alignment_approvers_method.png)
5. For the Territory Planning method, specify who can approve alignments.