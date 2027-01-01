---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e96d7504190a707aa318ce4ca152421deab0711221b6bfecb25eab210a146bf7
title: Customize Lightning Pages to View Summary Rollup Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fincl_summary_rollup_customize_record_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_customize_record_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f67428840398312653a1664e38d4ec121a88dd07357f2ce1f7fe926ef0ef074e
description: To show summary rollup results in a clear and organized format, add the Related Records Detail Display component to a Lightning record page.
products:
  - Financial Services
release: "264"
---
# Customize Lightning Pages to View Summary Rollup Results

To show summary rollup results in a clear and organized format, add the Related Records Detail Display component to a Lightning record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d170286e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170286e69 ">To customize a Lightning record page: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170286e69 ">
              <p>Modify All Data permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application
                permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, at the top of the page, select **Object Manager**.
2. Select either Party Relationship Group or Account object, and select **Lightning Record Pages**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Based on the Data Processing Engine definition that you run, choose the relevant record details page to view the summary rollup results. For example, if the Data Processing Engine definition that you selected aggregates financial information for a household, then you can view the summary rollup results both on the party relationship group and account record pages. If the Data Processing Engine definition that you selected aggregates financial information for an individual account, then you can view the summary rollup results on an account record page.
3. Click the page name, and then click **Edit**. If required, click **New** and create a page.
4. Drag the Related Record Detail Display component from the Components panel to the Lightning page canvas location where you want to position the component on the record page.
5. Save your changes.
6. If your page is new, activate the page.

#### See Also

- [_Salesforce Help:_ Rename Object, Tab, and Field Labels](https://help.salesforce.com/s/articleView?id=platform.customize_rename.htm&language=en_US)