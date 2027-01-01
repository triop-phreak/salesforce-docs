---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 976bd77b264ae221f3a388ccf80da60634bfa10b4deb7b64f3349df173a19298
title: Create a Sync Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_msgconfig_create_sync_msg_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_msgconfig_create_sync_msg_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 226f33cc333b7d0ad450971d184a4841daff2452594f431349d17eda48263776
description: To keep users engaged during the sync progress, configure sync messages.
products:
  - Consumer Goods
release: "264"
---
# Create a Sync Message

To keep users engaged during the sync progress, configure sync messages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1628e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1628e68 ">To create a sync message:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1628e68 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Sync Management**.
2. Click **Sync Messages**.
3. Click **New**.
4. Select a category.
    
    - StaticSyncMessages: to create a static sync message
    - DynamicSyncMessages: to create a dynamic sync message that contains a #recordCount# macro
    
    You can’t create core sync messages because they’re part of the core system and are only available through repository data. But you can add sync message translations to core sync messages.
5. Specify a label.
6. To create a translation for the sync message, perform these steps.
    1. From the Sync Message Translations section, click **New**.
    2. Select a language.
    3. Specify the sync message text that you want to add for the sync message configuration. If you’re adding a sync message translation for a dynamic sync message configuration, ensure that you add the #recordCount# macro to enable the CG Cloud mobile application to show dynamic sync message content.
    4. Save your changes.

To see the sync message configuration changes, restart the CG Cloud mobile application.