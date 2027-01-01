---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1305576cbc0c3617370fd254adea7546a3dfd1b7f3d711f95e8e4238adaf51b6
title: Expire a Sales Agreement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_user_expiresa_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_user_expiresa_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5ec56359662e4ee24161492888e7c15f8992a1c7b807f41e8efec1ff2fc034a
description: An active sales agreement automatically expires on its end date. You can’t edit an expired sales agreement. The status of the sales agreement updates to Expired on the end date after the daily system job runs at 1:00 AM. If the expiration process fails, you can manually change the status of the sales agreement to Expired. You can't expire an agreement before the end date.
products:
  - Manufacturing
release: "264"
---
# Expire a Sales Agreement

An active sales agreement automatically expires on its end date. You can’t edit an expired sales agreement. The status of the sales agreement updates to Expired on the end date after the daily system job runs at 1:00 AM. If the expiration process fails, you can manually change the status of the sales agreement to Expired. You can't expire an agreement before the end date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17004e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17004e69 ">To modify sales agreement</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17004e69 ">Read, Edit permissions on Sales Agreement</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note To terminate a sales agreement before its start date, cancel the sales agreement instead of expiring it.

1. In a sales agreement record, go to the Details tab.
2. Select a status corresponding to the Expired status code.
3. Save your changes.