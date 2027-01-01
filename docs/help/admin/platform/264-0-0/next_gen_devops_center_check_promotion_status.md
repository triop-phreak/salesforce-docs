---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 079e2b51dae90ac5931bd1db7700b8fc31979d11fd8b1e8d776a9bb3f0361ca0
title: Check Promotion Status and Deployment Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/next_gen_devops_center_check_promotion_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_check_promotion_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2e69ff199fb6c74f8bdd6404f64641666babb2ec7166e6b05cc2f3b7522ed7a
description: After a promotion completes, confirm the result from the pipeline, the work item record page, or Activity History. If a promotion fails, view the full error in Activity History. For more information about a deployment failure, review the deployment details in Setup.
products:
  - Salesforce Platform
release: "264"
---
# Check Promotion Status and Deployment Details

After a promotion completes, confirm the result from the pipeline, the work item record page, or Activity History. If a promotion fails, view the full error in Activity History. For more information about a deployment failure, review the deployment details in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20451e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20451e92 ">To check promotion and deployment status:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20451e92 ">Lifecycle Center Deployment Manager</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Troubleshoot a Stalled Promotion](https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_stalled.htm&release=264.0.0&type=5 "A promotion can stall while Lifecycle Center deploys changes to the target environment or merges changes into the target stage branch. Check the deployment and change request to determine where the promotion stalled, and then follow the appropriate recovery procedure.")
- [View Pipeline Events in Activity History](https://help.salesforce.com/s/articleView?id=platform.devops_center_pipeline_activity_history.htm&release=264.0.0&type=5 "DevOps Center provides a comprehensive history of all key pipeline events, including promotions, synchronizations, and errors (failures). You can use these events and their associated details for auditing, troubleshooting, and general visibility purposes.")

## Check Promotion Status

After a promotion runs, check the pipeline stage for a success or failure message. A failure message shows only a summary of the error.

To review the promotion at the pipeline-stage level, use these options from the stage menu:

- Select **Open Environment** to open the target environment and validate the promoted changes.
- Select **View Branch in Source Control** to open the stage branch in source control and review its files.

To review the result for an individual work item in Approved Work Items, use these options:

- From the work item menu, select **Open Environment** to open the development environment associated with the work item.
- From the work item menu, select **View Change Request** to open the change request in source control and review the work item's changes.

![Work item failure message with the View Details link highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_review_promotion.png)

## View the Full Error for a Failed Promotion

When a promotion fails, the error message shows only a summary. To see what went wrong, open Activity History from the failure message. Activity History shows the full error message and the work items that were part of the promotion.

1. In the failure message on the pipeline stage, click **View Details**.
    
    The Activity History tab opens with the full error message and the work items that were part of the promotion.
2. In the **Error Details** field, review the error type and the error message.
    
    ![Activity History record with the Error Details field highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_devops_center_error_details.png)
    
    For example:
    
    ```
    {"errorType":"DEPLOYMENT_FAILURE","errorMessage":"No components to deploy — the resolved component set was empty. Verify that the changed metadata entries match files in the project directory."}
    ```
    
    `errorType` identifies the kind of failure, and `errorMessage` describes what went wrong.
3. Resolve the issue, and then promote the work items again.
    
    - For a deployment failure, review the deployment in the target org. See [Review Deployment Details in Setup](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_check_promotion_status.htm&release=264.0.0&type=5 "If the failure message and Activity History don't provide enough information, review the deployment details in the target org.") or [Resolve Deployment Failures with Lifecycle Center MCP Tools](https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_resolve_deployment_failure.htm&release=264.0.0&type=5 "When a deployment fails, the Lifecycle Center MCP tools analyze the logs to find the problem and provide clear explanations or steps to fix it.").
    - For a repository rule violation, see [Lifecycle Center Error: Repository Rule Violations When You Promote to the Final Stage](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_troubleshoot_branch_protection.htm&release=264.0.0&type=5 "A promotion to the final pipeline stage deploys the changes, but the promotion fails with a repository rule violation. The work items stay in the previous stage, and the promotion change request stays open.").
    - If the promotion stalls, see [Troubleshoot a Stalled Promotion](https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_stalled.htm&release=264.0.0&type=5 "A promotion can stall while Lifecycle Center deploys changes to the target environment or merges changes into the target stage branch. Check the deployment and change request to determine where the promotion stalled, and then follow the appropriate recovery procedure.").

If you can't resolve the issue, contact Salesforce Support. Include the activity record name, the pipeline and stage, and the error details. See [Include This Information When Contacting Salesforce Support](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_contact_support.htm&release=264.0.0&type=5 "When you contact Salesforce Support about a Lifecycle Center issue, gather these details before opening a case to help support resolve the issue faster.").

For more about activity records, see [Lifecycle Center Events in Activity History](https://help.salesforce.com/s/articleView?id=platform.devops_center_activity_history.htm&release=264.0.0&type=5 "View a comprehensive timeline of key DevOps events, including commits, promotions, and synchronizations, to audit activity and troubleshoot errors.").

## Review Deployment Details in Setup

If the failure message and Activity History don't provide enough information, review the deployment details in the target org.

1. In the target org, go to Setup.
2. In the Quick Find box, enter Deployment Status, and then select **Deployment Status**.
3. From the list of succeeded or failed deployments, find the deployment associated with the promotion.
4. Click **View Details** and review the deployed changes and error details.
5. To validate the changes in the target org, return to the pipeline stage menu and select **Open Environment**.

If the pipeline remains at initiating deployment, see [Troubleshoot a Stalled Promotion](https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_stalled.htm&release=264.0.0&type=5 "A promotion can stall while Lifecycle Center deploys changes to the target environment or merges changes into the target stage branch. Check the deployment and change request to determine where the promotion stalled, and then follow the appropriate recovery procedure.").