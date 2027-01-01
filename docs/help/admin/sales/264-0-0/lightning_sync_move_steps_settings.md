---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16fe2d11a1358efd8c7b95624cb5477f52a9a5bbbab51ae4f32068f270aca581
title: Move Your Settings from Lightning Sync to Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_move_steps_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_steps_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8499ae44503ea2a10615dd22860b274da2e752071e4d2d390a0c318241dd090
description: After you get a clean report from the migration readiness check, move your Lightning Sync settings to Einstein Activity Capture. Accept the terms of service agreement and start your move. If you need more time to prepare, you can pause your migration and return to this step later. If you connect to Salesforce using Google, before you start your move, work with your Google admin to give the service account access to your Google users’ data.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Move Your Settings from Lightning Sync to Einstein Activity Capture

After you get a clean report from the migration readiness check, move your Lightning Sync settings to Einstein Activity Capture. Accept the terms of service agreement and start your move. If you need more time to prepare, you can pause your migration and return to this step later. If you connect to Salesforce using Google, before you start your move, work with your Google admin to give the service account access to your Google users’ data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83879e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83879e38 ">To access the Lightning Sync migration tool:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83879e38 ">
              <p>Manage Users</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Lightning Sync</p>
            </td>

          </tr>
        </tbody>
      </table>

Remember that your users can notice a pause in contact and event sync while we move settings, but users can continue working as usual. The migration tool ensures that no contact or event changes are lost during the transition. Any items that were updated in the interim sync after your settings are moved. Depending on the complexity of your configurations, the move could take some time.

For a reminder of what specifically is moved, see [How Does the Lightning Sync Migration Tool Work?](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_how_work.htm&type=5&language=en_US)

There’s no button for reverting to Lightning Sync after you’ve started moving your settings. But don’t worry: If you’re not feeling ready, you can cancel the tool for now and return at any time.

1. If you connect to Salesforce using Google, Salesforce provides a service account for you. You don’t need your Lightning Sync Google project or service account. Work with your Google admin to give the service account domain-wide authority and access to your users’ Google data. When prompted, copy the service account client ID and comma-delimited list of the OAuth scopes from the tool. Then, navigate to your Google Admin Console and add the service account client ID and OAuth scopes to your Google Workspace environment. See the [Google documentation about delegating domain-wide authority to a service account](https://developers.google.com/admin-sdk/directory/v1/guides/delegation#delegate_domain-wide_authority_to_your_service_account).
    
    We recommend that you keep your Lightning Sync Google project and service account active during the migration process. After you turn off Lightning Sync, you can delete your Google project and service account.
2. Accept the terms of service agreement for Einstein Activity Capture when ready. Then click **Next**. If you connect to Salesforce using Microsoft, you see the terms of service agreement after the readiness check.
3. Review the migration summary on the Ready to Migrate page. When you’re ready to move forward, click **Let’s Do This!**.
    
    ![Let's Do This Button on the Lightning Sync migration tool](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/s2x/lightning_sync_ma_do_this.png)

The tool confirms that your move is underway. When you close the tool, you return to your Lightning Sync settings in Setup. You can see your migration progress from both the Lightning Sync settings page and the Einstein Activity Capture settings page.

When migration is complete, your settings and configurations are moved the Einstein Activity Capture settings page, and syncing resumes for users. Next let’s locate your configurations. When you’re ready, you can update your previous Lightning Sync features or add Einstein Activity Capture features.