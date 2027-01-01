---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42e3aa013248d41a082ebd6bcea63af8fc0631c815cf6e0baf77ba1583639e0e
title: Add Screen Flows to Cadences with Cadence Step Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_automation_cadence_step_flow_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_automation_cadence_step_flow_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f252e7c73c90102044bc7e855c70bfa779b068138669ff3ee4ec2f54f8fe80aa
description: In Cadence Builder, you can specify a screen flow as a cadence step. Use screen flow steps to let reps create a case, event, or task or to perform another action. The screen flow runs when the rep initiates the step for a target from their Work Queue or the Sales Engagement component on target records. Salesforce admins or developers can get started by cloning and customizing the Cadence Step Flow templates included in Sales Engagement.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Add Screen Flows to Cadences with Cadence Step Flows

In Cadence Builder, you can specify a screen flow as a cadence step. Use screen flow steps to let reps create a case, event, or task or to perform another action. The screen flow runs when the rep initiates the step for a target from their Work Queue or the Sales Engagement component on target records. Salesforce admins or developers can get started by cloning and customizing the Cadence Step Flow templates included in Sales Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78142e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78142e80 ">To create cadences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78142e80 ">
              <p>High Velocity Sales Cadence Creator (Enterprise Edition)</p>
              <p>OR</p>
              <p style="margin-bottom:0;">High Velocity
                Sales Cadence Creator Included (Performance and Unlimited Editions)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78142e80 ">To create and edit flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78142e80 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

To create your own screen flows for cadence steps, use the Cadence Step Flow process type, or use one of the included flow templates based on that type.

With Sales Engagement, three cadence screen flow templates are included in Flow Builder.

- Create a Case
- Create a Task
- Create an Event

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Activate the flow templates before you clone them.

1. In Flow Builder, click **Cadence Step Flow**.
2. Choose the cadence step flow template you want to work with.
3. Clone the template and customize its elements to fit your business.