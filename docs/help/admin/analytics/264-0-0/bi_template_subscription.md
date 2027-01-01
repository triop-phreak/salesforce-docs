---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3ffae2335f8ea983bf1d0bb1e516147d321c71417094ff49b98ec9134acbe15
title: Track Your Renewal Business with the Subscription Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_subscription.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_subscription.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4074aa38a302043b8b43882e2d4ae2b481356942f5b18129f9c5fc2614fac303
description: Create an app to track your subscription renewals and the value of your subscription-based products in a dashboard. The Subscription Analytics template guides you through creating the app.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Track Your Renewal Business with the Subscription Analytics App

Create an app to track your subscription renewals and the value of your subscription-based products in a dashboard. The Subscription Analytics template guides you through creating the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition. Requires a CRM Analytics and Salesforce CPQ license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136354e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136354e64 ">To create and manage the Subscription Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136354e64 ">
              <span>Manage CRM Analytics Templated Apps</span>
            </td>


          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136354e64 ">To use the Subscription Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136354e64 ">
              <span>Use CRM Analytics Templated Apps</span>
            </td>

          </tr>
        </tbody>
      </table>

Before you create the app, make sure that:

- Your org has at least one Salesforce CPQ Subscription record.
- The Analytics Integration User has the appropriate [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=analytics.bi_templates_field_level_security.htm&release=264.0.0&type=5 "Before creating an app from a template, you may have to give the Analytics Integration User access to all fields used in the app.") to view the fields that you want to analyze.

1. From the Analytics tab or Analytics Studio, click **Create** and then select **App**.
2. Select the Subscription Analytics template to open the guided flow.
    
    The guided flow checks that your org meets the minimum requirements.
3. If your org meets the minimum requirements, click **Looks good, next**.
    
    If the requirements aren’t met, check the feedback.
4. Name and save your app.

#### See Also

- [Create Apps from CRM Analytics Templates: Start Here](https://help.salesforce.com/s/articleView?id=analytics.bi_app_prebuilt_getting_started.htm&release=264.0.0&type=5 "Follow these general procedures when you create Apps from any CRM Analytics Template. Before you create an app, see the help for the CRM Analytics Template you want to use for requirements and instructions specific to that template.")