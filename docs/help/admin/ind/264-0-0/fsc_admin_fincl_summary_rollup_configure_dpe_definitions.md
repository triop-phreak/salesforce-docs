---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0474b99a760c62be2806ebca741f25ef008f197e6c79bba54a1730290226241
title: Deploy Data Processing Engine Definitions for Financial Summary Rollup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fincl_summary_rollup_configure_dpe_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_configure_dpe_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca0da8c41b08bd2746d56aef239afba00d24ee79208a4b6038a0a752672786a8
description: Clone and customize Data Processing Engine definitions of the type Financial Summary Rollup based on your business requirements, and activate these definitions.
products:
  - Financial Services
release: "264"
---
# Deploy Data Processing Engine Definitions for Financial Summary Rollup

Clone and customize Data Processing Engine definitions of the type Financial Summary Rollup based on your business requirements, and activate these definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d250397e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250397e69 ">To clone and customize Data Processing Engine definitions of the type Financial
              Summary Rollup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250397e69 ">
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Data processing Engine, and then select **Data processing Engine**.
2. Click the List View Controls button (![List View Controls](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/rollup_definitions/listview_dropdown.png)), and click **New**.
3. Give a name to the list, specify the list API name, and save the list.
4. Click **Add Filter**, and specify these values:
    - Field: Process Type
    - Operator: Equals
    - Value: Financial Summary Rollup
5. Save the filter.
6. Scan through the predefined Data Processing Engine definitions available for financial summary rollup use cases.
7. Click a Data Processing Engine definition that you plan to clone and customize.
8. Click the arrow ![Dropdown Arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/rollup_definitions/clone_option.png) next to Save, and select **Save As**.
9. Specify the name, API name, and description, and save the definition.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Provide meaningful names for cloned and customized Data Processing Engine definitions. For example, if you're rolling up financial information for a household or individual account, specify the names accordingly.
10. Customize the definition if required.
11. Save and activate the definition.

#### See Also

- [_Salesforce Help:_ Create a Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.dpe_create.htm&language=en_US)
- [_Salesforce Help:_ Data Processing Engine Best Practices](https://help.salesforce.com/s/articleView?id=ind.dpe_best_practice.htm&language=en_US)