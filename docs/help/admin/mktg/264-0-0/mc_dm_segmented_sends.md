---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d5a71b7881b96c8057636ee694c51778bbab9dc53fc833b26e2ef636e5f7527
title: Enable Segmented Sends
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_segmented_sends.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_segmented_sends.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d251e4408ebc722b773eb601a0726eec980fdcfbfc608b15fe8727565c8fadbd
description: You can specify which users can view segmented sends within a campaign. Segmented sends were previously the default.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Enable Segmented Sends

You can specify which users can view segmented sends within a campaign. Segmented sends were previously the default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24193e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24193e38 ">To enable segmented sends:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24193e38 ">DMAdministrator License permission set and Administrator permission (mcdm_15
              namespace)</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, navigate to App Launcher.
2. Search for and select **Distributed Marketing Administration**.
3. On the Campaign Sends page, turn on **Allow permission set to control Segmented Send flow**.
    
    Segmented Send is now disabled for all users, unless they have the Distributed Marketing Segmented Send Permission Set assigned to them.

When you enable this setting, you must assign the Distributed Marketing Segmented Permission set to users who need access to segmented sends.