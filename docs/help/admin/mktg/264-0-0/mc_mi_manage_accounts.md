---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f05ed1b324604bf91a63818a3c9d51c5e2c09f7ae10343caf6fec416426a5922
title: Manage Ad Accounts on a Data Pipeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_manage_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_manage_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fff3757c71e2145171af49266d42f65d39d2e960702c1b1ad4a052b3cdab0f42
description: Add or remove ad accounts from an existing data pipeline and review the connection status of each account. You can manage multiple ad accounts in Google Ads and Meta Ads data pipelines.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Manage Ad Accounts on a Data Pipeline

Add or remove ad accounts from an existing data pipeline and review the connection status of each account. You can manage multiple ad accounts in Google Ads and Meta Ads data pipelines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1151e36">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1151e36 ">To manage accounts on a data pipeline</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1151e36 ">Marketing Intelligence Data Specialist</td>

          </tr>
        </tbody>
      </table>

For example, you run Meta Ads campaigns in North America, Europe, and Asia Pacific. Instead of creating a separate data pipeline for each region, add all three regional ad accounts to a single pipeline. If processing fails for the Europe account, the other accounts continue to process data. The Partial Success status indicates that one or more accounts require attention. You can investigate and reprocess the affected account without reprocessing the entire pipeline.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)

Note

Adding or removing accounts takes effect on the next pipeline run and doesn't affect previously processed data. When you reprocess the entire pipeline, the pipeline uses the current account list, updates existing records that it retrieves again, and adds new records. To review processing results, see [Monitor Data Pipeline Health](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pipeline_metadata_logs.htm&release=264.0.0&type=5 "Identify pipelines that need attention, investigate failed runs, and determine whether to reprocess or retransform data.").

1. In Marketing Intelligence, on the Data Management tab, select **Data Pipelines**.
2. Open the pipeline, and then select **Accounts**.
3. Under **Connected Accounts**, review which ad accounts are included in the pipeline, when they were added, and whether they're connected.
4. To add accounts, click **Add Account**, and then select the accounts to add to the pipeline.
5. If the list is empty or doesn't include an account that you want to add, enter its ID in **Account ID**. Separate multiple IDs with commas.
6. Click **Save**.
7. To remove an account from the pipeline, open the dropdown menu for the account, and then select **Delete**.

If all accounts are removed, the pipeline fails. The connection reports an error in Connection Management.