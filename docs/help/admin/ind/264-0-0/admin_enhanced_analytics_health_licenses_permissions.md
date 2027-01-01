---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f27814cdcf954300539970ad969c65599a6e0316743b6b3b20d944479210c5a
title: Assign Permission Sets for the Enhanced Analytics for Healthcare App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_enhanced_analytics_health_licenses_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_enhanced_analytics_health_licenses_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f2bcf84a80352df8727bcb7e47f2c46219bf4761f14a3d317bba6493b1d2d10
description: Assign permission sets to admins and users based on their required level of access to the Enhanced Analytics for Healthcare app.
products:
  - Health
release: "264"
---
# Assign Permission Sets for the Enhanced Analytics for Healthcare App

Assign permission sets to admins and users based on their required level of access to the Enhanced Analytics for Healthcare app.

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
      </table>

The Enhanced Analytics for Healthcare app is available with the Revenue Intelligence for Health or CRM Analytics for Health Cloud add-on license.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88457e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88457e69 ">To assign user permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88457e69 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88457e69 ">To set up the Enhanced Analytics for Healthcare app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88457e69 ">CRM Analytics Plus Admin and Healthcare Analytics Admin or Health Intelligence
              Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88457e69 ">To view, create, edit, and delete the Enhanced Analytics for Healthcare app
              dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88457e69 ">CRM Analytics Plus Admin and Healthcare Analytics Admin or Health Intelligence
              Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88457e69 ">To view the Enhanced Analytics for Healthcare app dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88457e69 ">CRM Analytics Plus User and Healthcare Analytics User or Health Intelligence
              User</td>

          </tr>
        </tbody>
      </table>

Assign the Analytics for Healthcare Admin permission set to users who manage Analytics for Healthcare dashboards. Assign the Analytics for Healthcare User permission set to users who only view Analytics for Healthcare dashboards. To assign the permission set:

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Click **Analytics for Healthcare Admin** or **Analytics for Healthcare User**.
3. Click **Manage Assignments**, and then **Add Assignments**. Then assign the permission set to users.
4. Save your assignments.