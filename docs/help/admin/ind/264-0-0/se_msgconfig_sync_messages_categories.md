---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e75dcad0edf86a748f0f05908949758f16f75f81091b538f44edbbff0d1d9a9f
title: Categories of Sync Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_msgconfig_sync_messages_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_msgconfig_sync_messages_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4006509e2c4da51c7da3cef89e11095cc90d402f1352b8440c6806341454d54f
description: This table describes the categories of sync messages that CG Cloud supports.
products:
  - Consumer Goods
release: "264"
---
# Categories of Sync Messages

This table describes the categories of sync messages that CG Cloud supports.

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
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2257e66">Message Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2257e69">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Message Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2257e66 ">Core Sync Messages</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2257e69 ">Messages that are part of the core system. These messages represent all labels (such as
            Connecting, Downloading App Content, Configuring app, Downloading data, Downloading more
            data, and Purging) and feedback messages (errors and warning messages). We deliver all
            available core sync messages as part of the core system within the repository data, with
            English as the default language. You can add sync message translations in the required
            language supported by your Salesforce org. You can’t add any new core sync messages.</td>

        </tr>
        <tr class="">
          <td data-label="Message Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2257e66 ">Static Sync Messages</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2257e69 ">
            <p>Messages that keep mobile app users engaged during the sync process. Static sync
              messages are fixed messages that appear exactly the way they are configured.</p>
            <p style="margin-bottom:0;">You can add up
              to 20 static sync messages, and can translate the messages to Salesforce supported
              languages.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Message Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2257e66 ">Dynamic Sync Messages</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d2257e69 ">Messages that show information on the total number of records that mobile app users
            have downloaded. To view dynamic content in a placeholder, use #recordCount#. For example, I
            see data everywhere - #recordCount# records have been inserted just for you. Adding
            #recordCount# placeholder to a dynamic sync message is mandatory.</td>

        </tr>
      </tbody>
    </table>