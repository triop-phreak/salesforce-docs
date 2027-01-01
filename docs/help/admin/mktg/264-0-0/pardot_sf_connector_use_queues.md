---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d10d4bab8aa2e4059424812a656af7dc5a167f0280234971ecaa659f00bbb8d8
title: Integrate Account Engagement with Salesforce Queues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_use_queues.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_use_queues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c975f42e61b2443894f1388370c40acd91aa53a81d45ce8ff019b9c4672e722
description: To use Account Engagement for lead assignment without disrupting your existing workflow, integrate it with Salesforce lead queues.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Integrate Account Engagement with Salesforce Queues

To use Account Engagement for lead assignment without disrupting your existing workflow, integrate it with Salesforce lead queues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113173e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113173e44 ">To integrate queues:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113173e44 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Users page. Select **Admin** (**Account Engagement Settings** in the Lightning app), and then **User Management** | **Users**.
2. Scroll to the Queues table, and click **\+ Add Queue**.
3. Select a queue from the dropdown.

Assign prospects to queues, just like you assign them to users or groups. After the lead is assigned in Salesforce, the new owner syncs back to the Account Engagement record.