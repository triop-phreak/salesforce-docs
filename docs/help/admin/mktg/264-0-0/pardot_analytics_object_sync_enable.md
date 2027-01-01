---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67c38f06c53946d0ff2c7208cdd7fc0c00da4bffb1eab2ea51b606c607cb90e4
title: Turn On Object Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_analytics_object_sync_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_analytics_object_sync_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcf1dc7de060ac52a203ec83116864d2d583581f0175f4c3ea207f716c87a222
description: To enable Object Sync, open Marketing Setup in Account Engagement.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Turn On Object Sync

To enable Object Sync, open Marketing Setup in Account Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: B2B Marketing Analytics and B2B Marketing Analytics Plus in
                Lightning Experience</p>
              <ul>
                <li>B2B Marketing Analytics Plus is available in Salesforce <strong>Enterprise</strong>,
                  <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Account
                    Engagement <strong>Premium</strong> Edition</span>. Also available in <span>Account
                    Engagement <strong>Plus</strong> and <strong>Advanced</strong>
                    Editions</span>
                  with the B2B Marketing Analytics Plus add-on.
                </li>

                <li>B2B Marketing Analytics is available in <span>Account Engagement <strong>Plus</strong>,
                    <strong>Advanced</strong>, and <strong>Premium</strong>
                    Editions</span>. Also available in <span>Account Engagement</span>
                  <strong>Pro</strong> and <strong>Ultimate</strong> Editions with the B2B Marketing Analytics
                  add-on.
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51216e110">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51216e110 ">To enable Object Sync:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51216e110 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

Before you set up Object Sync, make sure that Data Sync is turned on.

1. In Marketing Setup, enter Object Sync in the Quick Find box and select **Object Sync**.
2. Click **Open Account Engagement**, and then click **Edit**.
3. Select **Allow field replication in Tableau CRM**.
    
    To enable Object Sync for multiple business units, repeat this step for each business unit.
4. In Marketing Setup, turn on Object Sync next to Enhance Syncing for Custom Prospect Fields.
    
    ![Setup page shows Enhance Syncing on Custom Prospect Fields with the Toggle control set to Enabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/mcae_object_sync_toggle.png)
5. To select which custom fields to include in your dataset, click **Select Custom Fields**.
6. Click the fields you want, select **Include** from the dropdown, and click **Go** at the end of the list.
    
    ![Selector shows the text "With 3 selected Include" and a button labeled Go.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_analytics_object_sync_selector_go.png)
    
    Your selection isn’t complete until you sync the fields in the next step.
7. Back on the Object Sync page in Marketing Setup, click **Sync Now**.
    
    When you set up for the first time, we recommend that you sync twice to ensure that all data is carried over.
8. If you don’t have an Object Sync-enabled app, create one using the B2B Marketing Analytics (Object Sync for Pardot) app template.
    
    To get updated prospect field data, users must reconfigure their apps after you sync. Allow up to 24 hours for the new data to load.

Use the Marketing Setup page to sync the custom fields every time one is added, removed, or changed in Account Engagement. Then, notify users so that they can reconfigure their apps and receive the updates.