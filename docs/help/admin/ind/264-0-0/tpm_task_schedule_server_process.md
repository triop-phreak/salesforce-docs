---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75b8243143d9e66f8822a11c65ed4e9544f0eda555fe19b15f8c44300c44f6fc
title: Schedule an Apex Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_schedule_server_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_schedule_server_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aaf0fc943cacbc53609c8116e8cb9f072de5db0b7e417e7a0ca59b5c00da8101
description: Run batch processes to perform various actions. Before you run the processes, ensure that you load the master data.
products:
  - Consumer Goods
release: "264"
---
# Schedule an Apex Class

Run batch processes to perform various actions. Before you run the processes, ensure that you load the master data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Apex Classes, and then select **Schedule Apex**.
2. Enter a job name.
3. Select the Main Batch Class apex class.
4. Specify how often you want to run the Apex class:
    - Weekly: Enter one or more days of the week, such as Monday and Wednesday, to run the job.
    - Monthly: Enter either the date to run the job or the day, such as the second Saturday of every month.
    - Specific period: Enter the start and end dates of the Apex-scheduled class. If you enter a single day, the job runs only one time.
5. Save your changes.

- To see the details of the scheduled jobs, go to **Settings** | **Scheduled Jobs**.
- To see the details of Batch Process Job Monitor, go to **Setup** | **Environment** | **Jobs** | **Apex Jobs**.