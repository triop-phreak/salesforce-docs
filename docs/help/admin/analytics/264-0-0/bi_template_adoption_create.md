---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28b42fb11a3e41673de210ddd88df36573e52743d832fe4099a56b885a40da63
title: Create the Adoption Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_adoption_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_adoption_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f31c8192fcf282058bf87789397f6b265e97e810676d48454ffbae02b6eef535
description: Guided setup walks you through creating an app from the Adoption Analytics template.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create the Adoption Analytics App

Guided setup walks you through creating an app from the Adoption Analytics template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79591e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79591e64 ">To create and manage the Adoption Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79591e64 ">
              <p>Access Adoption Analytics Templates and Apps</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage CRM Analytics
                Templated Apps</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79591e64 ">To use the Adoption Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79591e64 ">Use CRM Analytics Templated Apps</td>

          </tr>
        </tbody>
      </table>

1. In the Analytics tab or Analytics Studio, select **Create** then **App** and select the Adoption Analytics template to open the guided flow.
2. Choose whether to create an app or use the settings from an existing app, and click **Continue**.
3. Enter the number of days of data, from 2 through 365, that you want CRM Analytics to store to use in the Adoption Analytics app.
    
    To prevent a user’s data from being retained, add the user’s 18-character Salesforce ID to the GDPR\_Legal\_Compute node in the dataflow.
4. If your org doesn’t use user roles, set Remove UserRole dependencies to **Yes**.
5. Click **Looks good, next**.
6. Give your app a name, and click **Create**.

#### See Also

- [Create Apps from CRM Analytics Templates: Start Here](https://help.salesforce.com/s/articleView?id=analytics.bi_app_prebuilt_getting_started.htm&release=264.0.0&type=5 "Follow these general procedures when you create Apps from any CRM Analytics Template. Before you create an app, see the help for the CRM Analytics Template you want to use for requirements and instructions specific to that template.")