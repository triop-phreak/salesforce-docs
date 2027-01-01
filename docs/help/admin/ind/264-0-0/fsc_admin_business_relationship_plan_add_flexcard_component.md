---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1905ca62b897ce252c33169d97337c4fba929ee8475caf95e62c4cecbaf953be
title: Add Flexcard Template Selector to Account Plan Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_business_relationship_plan_add_flexcard_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_add_flexcard_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e5411cb516d5b94a9946bec17d323e688c59c235a84552619b8eec744bf4de4
description: Configure the Flexcard Template Selector Lightning component on the Account Plan record page and let your users select the appropriate template from multiple options at runtime. To optimize your relationship team’s data gathering from different platform objects, add the prebuilt Account Plan Overview template to the Account Plan record page using the Flexcard Template Selector Lightning component. You can customize the Account Plan Overview template or create multiple standard templates to meet the specific data requirements of different business lines.
products:
  - Financial Services
release: "264"
---
# Add Flexcard Template Selector to Account Plan Record Page

Configure the Flexcard Template Selector Lightning component on the Account Plan record page and let your users select the appropriate template from multiple options at runtime. To optimize your relationship team’s data gathering from different platform objects, add the prebuilt Account Plan Overview template to the Account Plan record page using the Flexcard Template Selector Lightning component. You can customize the Account Plan Overview template or create multiple standard templates to meet the specific data requirements of different business lines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with <span>Financial Services Cloud</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52020e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52020e62 ">To configure the Flexcard Template Selector on the Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52020e62 ">
              <p>Financial Services Cloud Extension OR FSC Sales</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52020e62 ">To create or update Omnistudio components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52020e62 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

- Make sure that you configure Omnistudio in your Salesforce instance. See [Omnistudio Installation and Upgrade](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_release_summary_for_installation_and_upgrade.htm&type=5&language=en_US).
- [Disable Managed Package Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&type=5&language=en_US) setting in the Omnistudio.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. In the Quick Find box, enter Account Plan, and then select **Account Plan**.
3. Click **Lightning Record Pages**, and then select **Account Plan Record Page**.
4. Click **Edit**
5. In Lightning App Builder, drag the **Flexcard Template Selector** component onto the Overview tab of your page.
6. In the properties pane, select **Author Name** to show the Flexcards authored by that individual. If you want to use prebuilt Flexcard templates shipped by Salesforce, include 'Salesforce' as one of the selected authors from the list of available authors.
7. To use the prebuilt Account Plan Overview template, in the Properties pane, in Description, enter Account Plan Overview.
    
    If you customized the Account Plan Overview template or created a new one, add the relevant template name in the description field. The Flexcard templates are filtered based on the description and the author name that you provide.
8. Save your changes, and then activate the page, if necessary.
    
    To change the template that you selected for the account plan record, you must manually clear the Flexcard field in the existing account plan record or create an account plan record and select a different template. The template's data is populated based on the access permissions that the account plan creator has to the underlying records. After the template gets populated with the data, all users with access to the account plan record can view this information.