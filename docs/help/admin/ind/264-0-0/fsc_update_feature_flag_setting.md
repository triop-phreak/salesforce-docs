---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 202c3be2941488439b9dec8d80f7fa89ae5c9c6cd96479deb6b932e0fbec878a
title: Update the Feature Flag Setting Page Layout (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_update_feature_flag_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_update_feature_flag_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cd49cd5cfa8e406eb3f8f822c1ea72f313d3736d8a24b93ea18a72346662a42
description: Financial Services Cloud offers advanced features to improve performance and workflow. You’ll find these features grouped under Feature Flag Setting in the Custom Metadata Types page. Use these settings to customize your org for your business needs. Add the Active checkbox to the Feature Flag Setting page layout.
products:
  - Financial Services
release: "264"
---
# Update the Feature Flag Setting Page Layout (Managed Package)

Financial Services Cloud offers advanced features to improve performance and workflow. You’ll find these features grouped under Feature Flag Setting in the Custom Metadata Types page. Use these settings to customize your org for your business needs. Add the Active checkbox to the Feature Flag Setting page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d179346e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179346e71 ">To view the Group Builder Edit window</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179346e71 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extensions OR FSC Sales OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

 
| Feature Flag Setting | Description |
| --- | --- |
| Enable Enhanced Error Handling | Prevents silent failure of validation rules during trigger execution. |
| Enable Primary Contact after Undelete | Applicable to Individual accounts. When you restore a deleted Individual account from the org’s recycle bin, this setting resets that account as the primary contact. |
| Enable Relationship Group Hierarchy | Enables the creation of expanded account hierarchies for groups. For example, adding a subsidiary to a parent company or a household to another household. |
| Enable Relationships with other Accounts | When active, shows the Do the members have relationships with other accounts? section of the Group Builder Edit window. |
| Enable Relationships with other People | When active, shows the Do the members have relationships with other people? section of the Group Builder Edit window. |
| Query Optimization | Optimizes querying capabilities for orgs with large data sets and provides a database query performance gain of 40–60%. Auto-enabled for new package installations starting Winter ’21. |

1. From Setup, in the Quick Find box, enter Custom Metadata, and then select **Custom Metadata Types**.
2. Select **Feature Flag Setting**.
3. Click **Edit** for Feature Flag Setting Layout.
4. Drag the Active field from the palette to the Information section.
5. Save your changes.
    
    ![Feature flag setting active checkbox](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_household_feature_flag_setting.PNG)