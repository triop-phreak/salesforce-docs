---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f14cd3964d78b2b23ae2169b5e3351a76265728c91ca6bbfa84ed241496133b3
title: Schedule Accounting Subledger Jobs With Flow Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_schedule_jobs_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_schedule_jobs_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63f12a6dd784ad63a0356ca91b58d70e431e34e29be57815d5b17912c6e803a7
description: Specify when to run the Accounting Subledger job to generate transaction journal records.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Schedule Accounting Subledger Jobs With Flow Builder

Specify when to run the Accounting Subledger job to generate transaction journal records.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="REQUIRED EDITIONS AND USER PERMISSIONS"><caption>REQUIRED EDITIONS AND USER PERMISSIONS</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Accounting Subledger</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3754e74">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3754e77">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3754e74 ">To run Accounting Subledger jobs:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d3754e77 ">
            <p>Manage Accounting Subledger</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Run Accounting Subledger Job</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3754e74 ">To create flows:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d3754e77 ">Manage Flow</td>

        </tr>
      </tbody>
    </table>

Before setting up the Accounting Subledger job schedule, make sure that you completed these prerequisites.

- You turned on transaction journal creation.
- You're a Salesforce Admin, or you meet all of these requirements:
    - You have the Manage Accounting Subledger or Run Accounting Subledger Job permission set assigned to you.
    - You have the Manage Flow permission set assigned.
    - You're the default workflow user.
- At least one accounting set is active.

We recommend that you run the Accounting Subledger job manually at least once to verify your configuration and confirm the results before scheduling the job.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**, **Schedule-Triggered Flow**, and then **Create**.
3. Click **Set Schedule**.
4. Enter a start date, start time, and frequency that serves the needs of your accounting team. A daily frequency exceeds the monthly allotment included in your license, so we recommend that you start with a cadence of one to two times a week, or less. For optimal performance, we recommend that you select a time outside business hours, and that you consult your accounting and finance teams to determine the best schedule.
5. Click **Done**.
6. Hover over ![Add element circle icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/resources-product/images/flow_builder_small_circle_icon.png)and click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/resources-product/images/flow_builder_new_plus_sign_icon.png), and then **Subflow**.
7. Search for and then select **Subledger Job**.
8. Enter a label and, if needed, a description and then click **Done**.
    
    ![Example subflow for running Accounting Subledger](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/accounting_subledger/images/flow_add_subledger_element.png)
9. Save your changes.
10. Enter a flow label and, if needed, a description and then save your changes.
    
    ![Example Accounting Subledger job flow naming](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/accounting_subledger/images/flow_save_flow.png)
11. Save your changes.
12. Activate your flow.

See Also:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/images/icon_note.png)

Note Jobs can take up to two hours or more to be completed.

- [Identify Your Salesforce Org's Default Workflow User](https://help.salesforce.com/s/articleview?id=platform.workflow_defaultuser.htm&type=5)
- [Run Accounting Subledger Jobs Manually](https://help.salesforce.com/s/articleView?id=sfdo.asl_run_jobs_manually.htm&release=264.0.0&type=5 "Generate transaction journal records on-demand by running the Subledger Job flow.")
- [Considerations for Scheduling Accounting Subledger Jobs](https://help.salesforce.com/s/articleView?id=sfdo.considerations_for_scheduling_accounting_subledger_jobs.htm&release=264.0.0&type=5 "Evaluate your transactions and data needs to determine when to run Accounting jobs.")