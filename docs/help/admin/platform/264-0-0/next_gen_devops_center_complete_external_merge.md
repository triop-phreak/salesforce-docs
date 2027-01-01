---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26091d7907536b100fa577394b65b1a25062dc2e2c9eddcbce44853b8e781a95
title: Complete a Promotion After an External Merge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/next_gen_devops_center_complete_external_merge.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_complete_external_merge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3aed4f8b507ba09ad11a799dbf7503df6b355000fae23f6ab59bf7d3eb48c348
description: Deploy changes that were merged in source control to the stage org so the pipeline is in sync.
products:
  - Salesforce Platform
release: "264"
---
# Complete a Promotion After an External Merge

Deploy changes that were merged in source control to the stage org so the pipeline is in sync.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37734e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37734e92 ">To complete the promotion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37734e92 ">Lifecycle Center Deployment Manager</td>

          </tr>
        </tbody>
      </table>

The external merge is complete in source control. Complete the promotion before promoting additional changes to or from the affected stage. For metadata changes, wait until delayed events appear in Lifecycle Center before you continue.

1. Go to the Pipelines tab and select your pipeline.
2. On the stage that is out of sync, click **Complete Promotion**.
3. If you haven’t logged in to the environment for that pipeline stage from within Lifecycle Center, complete the login process.
4. In the Promotion Options window, select **Promote now**, the changes to promote and the Apex tests to run. See [Promotion Options](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_promotion_options.htm&release=264.0.0&type=5 "Select the promotion type, which changes to apply, and which Apex tests to run when you promote a stage or selected work items.").
5. Click **Promote**.
    
    Lifecycle Center deploys the externally merged changes to the environment associated with the stage.

To complete the promotion from the command line instead, run `sf devops promotion complete`. See [Quick Start: Use Salesforce CLI with Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_cli_quick_start.htm&release=264.0.0&type=5 "Use Salesforce CLI to automate Lifecycle Center tasks from the command line. In this quick start, you create and activate a pipeline, manage a work item, and promote changes to the next pipeline stage.").

#### See Also

- [External Merges](https://help.salesforce.com/s/articleView?id=platform.devops_center_handle_external_merges.htm&release=264.0.0&type=5 "Lifecycle Center detects external changes that you merge directly into a stage’s source control branch. ")
- [Promotion Options](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_promotion_options.htm&release=264.0.0&type=5 "Select the promotion type, which changes to apply, and which Apex tests to run when you promote a stage or selected work items.")