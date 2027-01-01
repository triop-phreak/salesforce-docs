---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fca3389094ae8d206a046070c1cbfc3b4a2ca3a832f91d43a771075ade9b79d
title: Run the Implementation Templates App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_market_templates_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_market_templates_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a0a5a1de2ad7645ef046194d62fc07401a2af058be8251207b186b83bac1a95
description: Download QA templates for testing and validating data sources directly to your workspace. You can then access the template whenever needed. A new page is created in your collection for each template you select. You can then go directly to the page and start checking your data sources.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Run the Implementation Templates App

Download QA templates for testing and validating data sources directly to your workspace. You can then access the template whenever needed. A new page is created in your collection for each template you select. You can then go directly to the page and start checking your data sources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34020e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34020e38 ">To run Marketplace apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34020e38 ">Admin, Power Users, or Viewers</td>

          </tr>
        </tbody>
      </table>

1. In Marketing Cloud Intelligence, on the **Marketplace** tab, select **Apps**.
2. Click **Installed Solutions**, and then select the **Implementation Templates** app.
3. From the **Data Provider QA Templates** dropdown, select the data source templates that you want to download to your workspace.
4. From the **QA Validation Templates** dropdown, select the validation templates that you want to download to your workspace.
5. From the **General Templates** dropdown, select the templates that you want to download to your workspace:
    - **Discovery Instructions**—Use this template as a checklist when sitting with a customer during the discovery phase.
    - **Email Optimization**—Use this template to check campaign performance.
    - **MPO**—Use this template to check Media Performance Optimization.
6. To add the templates to your workspace, click **Create**. The **Visualize** tab opens showing the last created dashboard page displayed by default. A collection and dashboard page is created for each template that you selected.
    
    ![Visualize Tab dashboard page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_market_templates_dashboard.png)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">QA Frameworks</strong></td><td class="slds-cell-wrap">Contains a dashboard page for each data source that you selected.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">QA Validations</strong></td><td class="slds-cell-wrap">Contains a dashboard page for each validation template that you selected.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Jumpstart</strong></td><td class="slds-cell-wrap">If you selected <strong class="uicontrol">MPO</strong> or <strong class="uicontrol">Email Optimization</strong>, a separate collection is created with a dashboard page for each template.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Discovery</strong></td><td class="slds-cell-wrap">f you selected <strong class="uicontrol">Discovery Instructions</strong>, two dashboard pages are created: <strong class="uicontrol">Discovery Instructions</strong> and <strong class="uicontrol">Rollout Instructions</strong>.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Rollout Instructions</strong></td><td class="slds-cell-wrap">If you selected the <strong class="uicontrol">Rollout Instructions</strong> template, in addition to the new collection and dashboard page, calculated dimensions are also created. Review the<strong class="uicontrol"> Rollout Instructions</strong> template to see how to use these calculated dimensions.</td></tr></tbody></table>