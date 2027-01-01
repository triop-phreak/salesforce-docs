---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: feed368a595a375d96233d88a10b3f995cec52c51264a67d63dfc7fa33584220
title: Manage Access to the Einstein Relationship Insights App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_arc_admin_manage_eri_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_arc_admin_manage_eri_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71b661cf691038e7833a86dfc33ee3c8121e0404a6e57ac61b8fa9cb8c7dc21c
description: Confirm that your users have access to the connected app so they can access Einstein Relationship Insights.
products:
  - Financial Services
release: "264"
---
# Manage Access to the Einstein Relationship Insights App

Confirm that your users have access to the connected app so they can access Einstein Relationship Insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d337471e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d337471e72 ">To view ARC Einstein Relationships Insights</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d337471e72 ">
              <p>Financial Services Cloud Extension OR FSC Sales</p>
              <p>AND</p>
              <p>FSC Package</p>
              <p>AND</p>
              <p>Einstein Relationship Insights Starter</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Einstein Relationship Insights Growth</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Profiles**.
2. Select the profile that you want to give access to.
3. Click **Edit**.
4. Under Connected App Access, select **Einstein Relationship Insights Canvas App**.
    
    ![Connected app access ERI canvas app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/arc/arc_eri_configure3.PNG)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Salesforce recommends that you don’t change the connected app name.
5. Save your changes.
    
    Repeat this process for any profiles that need access.

#### See Also

- [_Extend Your Industries Cloud with Common Features_: Enable and Configure Einstein Relationship Insights](https://help.salesforce.com/s/articleView?id=ind.task_admin_enable_eri.htm&type=5&language=en_US)