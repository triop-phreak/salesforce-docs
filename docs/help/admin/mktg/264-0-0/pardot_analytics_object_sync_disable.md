---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43a182a77a7d36d2d058eca1672d91233d41ba301a7c1b9ee502cfee4638f1d1
title: Turn Off Object Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_analytics_object_sync_disable.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_analytics_object_sync_disable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6140dc27caff1b32b8187a008eb0c3e5d3e41035a9eebd5943c7a0edfe16fc8a
description: To disable Object Sync, deselect syncing fields, update settings, and turn off the feature in Marketing Setup.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Turn Off Object Sync

To disable Object Sync, deselect syncing fields, update settings, and turn off the feature in Marketing Setup.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97674e107">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97674e107 ">To enable Object Sync:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97674e107 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Marketing Setup, enter Object Sync in the Quick Find box and select **Object Sync**.
2. [Remove all fields from the dataset](https://help.salesforce.com/s/articleView?id=mktg.pardot_analytics_object_sync_delete_fields.htm&release=264.0.0&type=5 "To remove your Object Sync custom fields from CRM Analytics, complete a few tasks in Salesforce and Account Engagement.").
3. From Marketing Setup, click **Open Account Engagement** and deselect the option to allow field replication.
    
    ![Checkbox with "Allow prospect custom field replication in Tableau CRM](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_object_sync_allow_pi_setting.png)
4. From Setup, click **Sync Now**.
    
    This step syncs the blank dataset, which deletes the fields from CRM Analytics.
5. To disable Object Sync for all of your business units, toggle the Enhance Syncing for Custom Prospect Fields setting to Disabled.
    
    ![Enhance Syncing setting shows the toggle still enabled. Toggle it to Disabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/mcae_object_sync_toggle.png)
    
    If you’re only disabling Object Sync for certain business units, skip this step.
6. Notify users that the dataset is no longer available and to reconfigure their affected apps.