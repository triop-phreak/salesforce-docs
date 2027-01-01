---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43d075855cd2ad5925f4890d56680360ab11666ad1b2c63c8355ef9be8e75ec4
title: Review and Complete Asset Promotions from Exploratory Orgs to Production
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_admin_review_complete_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_admin_review_complete_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab794c16bac9855b6d2be165b4c76649aab04bb4597a61026e2f9dc30ed2ab1a
description: Analyst promotion requests from Exploratory Orgs appear in Task Manager in Tableau Next. Review the requested assets, choose a promotion flow, and complete the deployment.
products:
  - Tableau Next
release: "264"
---
# Review and Complete Asset Promotions from Exploratory Orgs to Production

Analyst promotion requests from Exploratory Orgs appear in Task Manager in Tableau Next. Review the requested assets, choose a promotion flow, and complete the deployment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d27603e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27603e54 ">To manage promotion requests:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27603e54 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set</td>

          </tr>
        </tbody>
      </table>

Task Manager is available only in production. Promotions aren't manageable from a sandbox org.

All promotion approvers in your production org can see and act on promotion requests in Task Manager. Any approver can take over a promotion that another approver started. After you choose a promotion flow for a request, the other flow becomes unavailable for that request.

1. In your Tableau Next production org, open Task Manager.
    
    Promotion requests are sorted by last update date. Requests in a terminal status—Completed, Rejected, or Failed—are filtered out after 90 days.
2. Select the promotion request to review.
    
    The request shows the assets the analyst wants to promote. Check any note the analyst added to the request. Instructions can include information such as which CSV file to upload or which users need access to the promoted assets.
3. Review the promoted content.
    
    - If assets in the request share an API name with existing production assets but have a different asset ID, a warning appears. Review these assets carefully before approving as they can affect existing content in production.
    - If the Exploratory Org is on a newer Salesforce version than production, the promotion is blocked due to a schema mismatch. Resolve the version difference before proceeding.
4. Approve or reject the request.
    - To approve, select **Approve** and continue to the next step.
    - To reject, select **Reject**. The request moves to Rejected status and no further action is needed.
5. Choose a promotion flow.
    - **Guided flow**: Use the step-by-step promotion UI to migrate assets, upload any CSV files, and configure access. Available when the promoted content doesn't include Excel files or data connections. Continue to the next step.
    - **Salesforce CLI**: Download a manifest XML and deploy assets using the Salesforce CLI. Always available; required when promoted content includes Excel files or data connections. See [Promote Tableau Next Assets to Production Using the Salesforce CLI](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_promote_assets_cli.htm&release=264.0.0&type=5 "Download a manifest from Task Manager, retrieve asset metadata from the source org, and deploy it to your production org using the Salesforce CLI and VS Code.").

Guided Flow Promotion

1. Upload CSV files if prompted.
    
    This step appears only when the promoted content includes data from CSV files. Upload files one at a time. Data streams are automatically mapped to the uploaded files if they're compatible. For a second or later promotion of the same content, choose to reuse the previously uploaded file or upload a new one.
2. Configure access control.
    
    Share the promoted assets with production users or adjust existing access. Admins automatically receive full access (create, read, update, delete, and share) to all newly promoted Tableau Next content. For assets promoted a second or later time, you receive access only if you don't already have it.
3. Complete the promotion.
    
    The promotion moves to Completed status in the Task Manager and assets can be accessed in production. Tableau Next removes your access to the promoted content in the Exploratory Org.

If the promotion fails, an error message appears with a list of assets that were partially promoted and remain in production. Delete these assets manually before retrying the promotion.

#### See Also

- [_Salesforce Help_: Promote Tableau Next Assets to Production Using the Salesforce CLI](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_promote_assets_cli.htm&language=en_US)