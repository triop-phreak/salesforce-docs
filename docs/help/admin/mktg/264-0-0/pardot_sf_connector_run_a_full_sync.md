---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46417b2d215c22a5b75067e4e933590f1d0ec0394ab57648f51c1dd3a70abbe7
title: Run a Full Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_run_a_full_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_run_a_full_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1badd13b501848dcece249e754fa1cba37209ab20376b05b4bd7ce14ada8d62f
description: Sync all your prospect records with Salesforce.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Run a Full Sync

Sync all your prospect records with Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51546e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51546e56 ">To use the Sync All Prospects option:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51546e56 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Business units with fewer than 500,000 prospects can trigger a full sync once every 7 days using the Sync All Prospects option. For larger volumes of data, contact Salesforce Customer Support to run a full sync.

1. Open the Connectors page.
    - In Account Engagement, select **Admin** and then select **Connectors**.
    - In the Lightning app, select **Account Engagement Settings** and then **Connectors**.
2. Next to the Salesforce connector, click the ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) icon, and select **Sync All Prospects**.
    
    ![Sync All Prospects](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_sync_all_prospects.png)
3. Review the information in the pop-out box, and select **Sync Prospects**.
4. In the pop-out box, confirm that all prospects are queued to sync, and then click **OK**.

Review the sync queue and sync errors. A synced prospect isn’t removed from the queue until their record has been synced with Salesforce without issues. Synced prospects with issues are sent to the sync error queue.

#### See Also

- [Review and Clear Prospect Sync Errors](https://help.salesforce.com/s/articleView?id=mktg.pardot_clear_prospect_sync_errors.htm&release=264.0.0&type=5 "After you resolve prospect sync errors, you can resync those prospects from the sync error page in Account Engagement. Depending on the errors, it’s possible your Salesforce admin has to resolve them.")