---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d71a648c5f2ef3c57268b334cce829338f757a74bd9eb2ca867bcaa1dc67ace5
title: Evaluate Your Marketing with the Campaign Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_campaign.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_campaign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2efdc0cb8665299b0da32e022a4eb250de95e1b6a404810dd27c4ac43311bf2
description: See how your marketing campaigns translate to revenue and impact the bottom line. Compare performance over time, drill into regional top performers, and highlight successful campaigns. Also review channels to see which are most effective. The Campaign Analytics template guides you through creating the app.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Evaluate Your Marketing with the Campaign Analytics App

See how your marketing campaigns translate to revenue and impact the bottom line. Compare performance over time, drill into regional top performers, and highlight successful campaigns. Also review channels to see which are most effective. The Campaign Analytics template guides you through creating the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition. Requires a CRM Analytics license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150613e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150613e64 ">To create and manage the Campaign Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150613e64 ">Manage CRM Analytics Templated Apps</td>


          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150613e64 ">To use the Campaign Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150613e64 ">Use CRM Analytics Templated Apps</td>

          </tr>
        </tbody>
      </table>

Before you create an app, make sure that:

- You have at least one row of data in the customizable Campaign Influence object.
- The Analytics Integration User has the appropriate [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=analytics.bi_templates_field_level_security.htm&release=264.0.0&type=5 "Before creating an app from a template, you may have to give the Analytics Integration User access to all fields used in the app.") to view the fields that you want to analyze.

1. From the Analytics tab or Analytics Studio, click **Create** and then select **App**.
2. Select the Campaign Analytics template to open the guided flow.
    
    The guided flow checks that your org meets the minimum requirements.
3. If your org meets the minimum requirements, click **Looks good, next**.
    
    If the requirements aren’t met, check the feedback.
4. Name and save your app.

#### See Also

- [Create Apps from CRM Analytics Templates: Start Here](https://help.salesforce.com/s/articleView?id=analytics.bi_app_prebuilt_getting_started.htm&release=264.0.0&type=5 "Follow these general procedures when you create Apps from any CRM Analytics Template. Before you create an app, see the help for the CRM Analytics Template you want to use for requirements and instructions specific to that template.")