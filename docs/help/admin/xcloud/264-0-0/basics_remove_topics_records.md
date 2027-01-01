---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de1241c5e780993d7441596e8a765ec041b8988c4455fb45209ccbe6224c8034
title: Remove Topics from Records in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/basics_remove_topics_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.basics_remove_topics_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25866b5c702922698e705d321138abdd42817885579b236a496ad3cedce4cee5
description: Remove a topic from a record if it no longer applies.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Remove Topics from Records in Salesforce Classic

Remove a topic from a record if it no longer applies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23199e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23199e58 ">To remove topics from a record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23199e58 ">
              <p>Read and Edit on the record </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">
                Assign Topics</p>
            </td>

          </tr>
        </tbody>
      </table>

Removing topics doesn’t delete them. Before you remove a topic from a record, consider whether someone else added it; they may be using the topic to track the record.

1. On the top of the record detail page, click **Topics**.
2. Click ![Remove topic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/chatter_delete_x.png) next to the topic you want removed from the record.
3. Click **Done** or press ENTER.

Removing a topic from a record removes the record from any list views using that topic as a filter. If Chatter is enabled, the record is also removed from the Records tab of the topic detail page.