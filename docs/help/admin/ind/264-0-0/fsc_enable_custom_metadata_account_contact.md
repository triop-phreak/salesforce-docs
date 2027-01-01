---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6220d7e413698b130668e236fdc14f31a4e1974caa39b30e8475055b07a5e9b4
title: Enable Management of Member Relationships with Other Accounts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_enable_custom_metadata_account_contact.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_enable_custom_metadata_account_contact.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e22891ac0fa87990774f795420023d55daa34ddebfff4ea0a290f4f070afb8dd
description: Use the Enable Relationships with other Accounts custom metadata types to enable expanded relationship group hierarchies and relationship cyclic validation. Select the Active checkbox to show the Do the members have relationships with other accounts? section of the Group Builder Edit window.
products:
  - Financial Services
release: "264"
---
# Enable Management of Member Relationships with Other Accounts (Managed Package)

Use the Enable Relationships with other Accounts custom metadata types to enable expanded relationship group hierarchies and relationship cyclic validation. Select the Active checkbox to show the Do the members have relationships with other accounts? section of the Group Builder Edit window.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d251006e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d251006e72 ">To view the Group Builder Edit window</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d251006e72 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extensions OR FSC Sales OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. From Setup, in the Quick Find box, enter Custom Metadata, and then select **Custom Metadata Types**.
2. Select **Manage Records** for Feature Flag Settings.
3. Select **Edit** for the Enable Relationships with other Accounts custom metadata type.
4. Select **Active** to show the Do the members have relationships with other accounts? section of the Group Builder Edit window.
5. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If you don’t see the Active checkbox, add it to the page layout of Feature Flag Setting.
    
    ![Feature flag settings accounts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_household_feature_flag_setting_account.PNG)

#### See Also

- [Enable Management of the Group’s Relationships with Other Groups (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_enable_metadata_aar.htm&release=264.0.0&type=5 "Use the Enable Relationship Group Hierarchy custom metadata types to enable expanded relationship group hierarchies.")
- [Update the Feature Flag Setting Page Layout (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_update_feature_flag_setting.htm&release=264.0.0&type=5 "Financial Services Cloud offers advanced features to improve performance and workflow. You’ll find these features grouped under Feature Flag Setting in the Custom Metadata Types page. Use these settings to customize your org for your business needs. Add the Active checkbox to the Feature Flag Setting page layout.")