---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 009be4aecaf36053fc7c3104037e30359b697d7d55d1379ff7a3fecb9ee87ab8
title: Install the C360 Semantic Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_insights_install_c360sdm.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_insights_install_c360sdm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a8ae2c8e2b2d4ff65379dec528f184fb975bba53aa39fcc0f9eaf8a8222cc84
description: Step 3 for setting up Sales Insights is to verify that the C360 Semantic Model is installed. The C360 Semantic Model is a unified semantic model that serves as a central foundation to define and manage metrics derived from standard Salesforce objects. It defines the relationships between Sales Insights objects.
products:
  - Sales Cloud
release: "264"
---
# Install the C360 Semantic Model

Step 3 for setting up Sales Insights is to verify that the C360 Semantic Model is installed. The C360 Semantic Model is a unified semantic model that serves as a central foundation to define and manage metrics derived from standard Salesforce objects. It defines the relationships between Sales Insights objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales in <strong>Max Edition</strong> and <strong>Agentforce 1 Edition</strong>, or with Agentforce for Sales Add-On license in <strong>Core</strong>, <strong>Advanced</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22810e82">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22810e82 ">To set up Sales Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22810e82 ">Sales Insights Admin</td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22810e82 ">To manage Sales Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22810e82 ">Data Cloud Architect (or System Administrator)</td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22810e82 ">To use Sales Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22810e82 ">Tableau Next Limited Consumer and Data Cloud User</td>

          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22810e82 ">To manage and use Sales Insights in companion orgs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22810e82 ">Tableau Next Limited Consumer and Data Cloud One User</td>

          </tr>
        </tbody>
      </table>

For more information about the C360 semantic model, see [The C360 Semantic Model](https://help.salesforce.com/s/articleView?id=data.c360_a_sl_c360sdm_intro.htm&language=en_US).

1. On the Sales Insights setup page, at step 3, click **Go to Setup**.
2. On the C360 Semantic Model Setup page, open the dropdown menu for the data space where you plan to create Sales Insights, and click **Install**.
3. Allow some time for the components to install. You can view progress under the tab for the data space. The Setup page adds a tab for each installed C360 Semantic Model, where you can view monitoring and resources information.
4. Return to the Sales Insights Setup page to continue setting up Sales Insights.