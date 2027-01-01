---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61b15b0b2971dc57b828c86f3735d24e7693aa94ba2f49b7385a5e5567915715
title: Assign Einstein Relationship Insights Licenses to ARC Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_arc_admin_assign_eri_license.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_arc_admin_assign_eri_license.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f7d9bec62e1fd0d703d82cf4c4cc0ebcff0a77323851c51e95a478e0f4a3093
description: To provide your users with access to Einstein Relationship Insights, assign a license.
products:
  - Financial Services
release: "264"
---
# Assign Einstein Relationship Insights Licenses to ARC Users

To provide your users with access to Einstein Relationship Insights, assign a license.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52886e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52886e72 ">To view ARC Einstein Relationships Insights</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52886e72 ">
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

1. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
2. Select one of the two permission sets:
    
    To assign the Einstein Relationship Insights Growth license, select **ERI Growth User**.
    
    To assign the Einstein Relationship Insights Starter license, select **ERI Starter User**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note For Salesforce orgs with the Restricted Twitter license, also select **ERI Twitter User**.
3. Click **Manage Assignments**.
4. On the Assigned Users page, click **Add Assignments**.
5. Select the users that you want to assign licenses to, and click **Assign**.