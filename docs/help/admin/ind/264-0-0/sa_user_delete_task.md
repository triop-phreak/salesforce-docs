---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 185dd4595405c8bb53d0423d029eff282c7793f53a6a3b390c256ad3282f6eeb
title: Delete a Sales Agreement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_user_delete_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_user_delete_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b3bc751e1ae2470e5b85ba5d53d4ff5173fa9edb249bf20857aea9efa37ea08
description: You can delete an active, approved, canceled, or expired sales agreement that contains products or categories. You can't delete a sales agreement if it has an order or a contract associated with it.
products:
  - Manufacturing
release: "264"
---
# Delete a Sales Agreement

You can delete an active, approved, canceled, or expired sales agreement that contains products or categories. You can't delete a sales agreement if it has an order or a contract associated with it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21424e69">General User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="General User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21424e69 ">To delete sales agreement</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21424e69 ">Delete Sales Agreements</td>

          </tr>
        </tbody>
      </table>

1. On a sales agreement record, click **Delete**.
2. To confirm your action, click **Delete**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note All account product forecast records linked to a deleted sales agreement are also deleted.