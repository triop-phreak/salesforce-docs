---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2a89ee0d593337a85df047d6da209a024480e117045db5a391856c3b50f45a8
title: Assign Object Permissions for Financial Summary Rollup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fincl_summary_rollup_object_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_object_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d64405e6d2602e7829f3ab0c47b7202e73e8fd9848adc9b01965e3b98e48af2d
description: Enable permissions on the Account Financial Summary object to access financial summary results and periodically refresh them for updates.
products:
  - Financial Services
release: "264"
---
# Assign Object Permissions for Financial Summary Rollup

Enable permissions on the Account Financial Summary object to access financial summary results and periodically refresh them for updates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35402e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35402e69 ">To assign object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35402e69 ">
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, find and select **Profiles**.
2. Select a profile.
3. If you're using the enhanced profile user interface:
    1. Click **Object Settings**.
    2. In the Find Settings box, find and select **Account Financial Summary**.
    3. Click **Edit**.
    4. In the Object Permissions section, assign **Read** and **View All** permissions to the relationship manager profile.
    5. Save your changes.
    6. Next to Object Settings, click ![dropdown icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/rollup_definitions/dropdown.png), and then select **System Permissions**.
    7. Click **Edit**.
    8. Select **View Setup and Configuration**.
    9. Save your changes.
4. If you're using the original profile user interface:
    1. Click **Edit**.
    2. In the Standard Object Permissions section, for Account Financial Summary, assign **Read** and **View All Records** permissions to the relationship manager profile.
    3. In the Administrative Permissions section, select **View Setup and Configuration**.
    4. Save your changes.