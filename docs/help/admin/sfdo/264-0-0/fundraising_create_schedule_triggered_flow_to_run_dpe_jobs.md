---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 466072fa2d9c151ce2ffeca999f850ab709ed6a8fc73599ddee550e58635844b
title: Schedule RFM Score Calculation in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_create_schedule_triggered_flow_to_run_dpe_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_create_schedule_triggered_flow_to_run_dpe_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c075a31374742f476c4722e41534ebbee7ad3cbf68513c406ce80006f0936dbd
description: Automate the Recency, Frequency, and Monetary Value (RFM) score calculation DPE jobs by creating a flow that runs based on a specified date, time, and frequency.
products:
  - Nonprofit
release: "264"
---
# Schedule RFM Score Calculation in Nonprofit

Automate the Recency, Frequency, and Monetary Value (RFM) score calculation DPE jobs by creating a flow that runs based on a specified date, time, and frequency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27604e42">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d27604e42 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d27604e42 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with Nonprofit Cloud
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27604e87">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27604e90">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27604e87 ">To create a scheduled-triggered flow for Fundraising:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d27604e90 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Fundraising_Admin permission set group</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Start From Scratch** and click **Next**.
4. Select the **Schedule-Triggered Flow** template, and click **Create**.
5. In the Start node, click **Set Schedule**, and specify the date, time, and frequency to run the flow.
6. Click Add Element (![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/resources-product/images/fundraising/icon_addelement.png)) and select **Action**.
7. In the Category section, select **Data Processing Engine**.
8. In the Action field, select the **RFM Score Calculation** data processing engine definition.
9. Enter a label and API name for the flow.
10. Click **Save**.
11. Enter a flow label, save your changes, and then activate the flow.