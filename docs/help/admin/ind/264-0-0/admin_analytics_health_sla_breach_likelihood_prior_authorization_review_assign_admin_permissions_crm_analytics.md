---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85a54bb7f83b6806d981c0730da629af75cfc0c32bfe7345330aeaa1d3a7ae63
title: Assign Permission Sets for the CRM Analytics Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_analytics_health_sla_breach_likelihood_prior_authorization_review_assign_admin_permissions_crm_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_analytics_health_sla_breach_likelihood_prior_authorization_review_assign_admin_permissions_crm_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70cd2d2019a0c047916d1320980fa7b599e4c00c2ecc69d0d1123391fbe5dae4
description: Assign permission sets to Salesforce admins and users based on their required level of access to the Prior-Authorization Review SLA Breach Predictions and Services Pathway and Bundling Recommendations CRM Analytics templates.
products:
  - Health
release: "264"
---
# Assign Permission Sets for the CRM Analytics Templates

Assign permission sets to Salesforce admins and users based on their required level of access to the Prior-Authorization Review SLA Breach Predictions and Services Pathway and Bundling Recommendations CRM Analytics templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d140530e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d140530e66 ">To assign user permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d140530e66 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The Prior-Authorization Review SLA Breach Likelihood template is available with the Health Intelligence license and the CRM Analytics for Healthcare license. The Services Pathway and Bundling Recommendations template is available with the Health Intelligence license.

1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
2. If your org has the CRM Analytics for Healthcare license, select the permission set to assign.
    - CRM Analytics Plus Admin: Salesforce admins can access all the features enabled by the CRM Analytics Plus license.
    - CRM Analytics Plus User: Users can access the read-only features enabled by the CRM Analytics Plus license.
    - Health Cloud Utilization Management: Analytics Integration users get read access to Health Insurance records, and create, read, and update access to Utilization Management records.
3. If your org has the Health Intelligence license, select the permission set to assign.
    - Health Intelligence Admin: Salesforce admins can create and customize apps by using the templates that are included with the Health Intelligence license.
    - Health Intelligence User: Users can view the apps installed by using the templates that are included with the Health Intelligence license.
    - Health Cloud Utilization Management: Analytics Integration users get read access to Health Insurance records, and create, read, and update access to Utilization Management records.
4. Click **Manage Assignments**, and then click **Add Assignments**.
5. Select the users, click **Assign**, and then click **Done**.