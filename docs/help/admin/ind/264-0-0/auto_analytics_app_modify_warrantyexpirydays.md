---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 131076ee8a7a609306f7e434eb9ae7a295844643d631c1219252462b00070d86
title: Modify Days to Warranty Expiry
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_analytics_app_modify_warrantyexpirydays.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_analytics_app_modify_warrantyexpirydays.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34edac20f5d3856fd970b46fa6e50c3bc3f16d7da0952cc9685a2a9e84774d9b
description: Analytics for Automotive categorizes the vehicles as warranty expiring if the warranty expiry date is less than a specific number of days. By default, the value is 60 days. You can modify the default value based on your business needs.
products:
  - Automotive
release: "264"
---
# Modify Days to Warranty Expiry

Analytics for Automotive categorizes the vehicles as warranty expiring if the warranty expiry date is less than a specific number of days. By default, the value is 60 days. You can modify the default value based on your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions where Automotive Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111588e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111588e66 ">To edit default values in Analytics for Automotive app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111588e66 ">CRM Analytics Plus Admin and Manufacturing Analytics Admin</td>

          </tr>
        </tbody>
      </table>

To modify the default value:

1. Open the **Vehicle Portfolio Insights** dashboard.
2. Open the JSON editor (Use Cmd + E keys for Mac or Ctrl + E keys for Windows).
3. Search **Warranty\_KPI\_1** in steps.
4. In the Warranty\_KPI\_1 step definition, find the filters section within the columns object.
5. In the filters section, find the **WarrantyDaysToExpire** filter and replace 60 with required number of days.
6. Search for **Vehicle\_Warranty\_1** step
7. In the query object of the Vehicle\_Warranty\_1 step definition, find the section that contains the text \[."60 days ago"\].
8. Replace 60 with required number of days.
9. Click **Done**.
10. Click **Save**.