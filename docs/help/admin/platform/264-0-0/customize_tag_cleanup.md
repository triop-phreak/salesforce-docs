---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bf187c4487fce1c2775e59c0f06eff62f493989482902e68d07e0d7f79eabfb
title: Delete Personal Tags for Deactivated Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_tag_cleanup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_tag_cleanup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99fa499d77c9f036e36d815052ed2ba9c8530cab116aeea3fdc1cc14956afba6
description: Your org can have up to 5,000,000 personal and public tags applied to records across all users. If your org is approaching this limit, delete personal tags for deactivated users.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Delete Personal Tags for Deactivated Users

Your org can have up to 5,000,000 personal and public tags applied to records across all users. If your org is approaching this limit, delete personal tags for deactivated users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Personal Tag Cleanup available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17161e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17161e63 ">To delete personal tags for deactivated users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17161e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Personal Tag Cleanup in the Quick Find box, then select **Personal Tag Cleanup**.
2. Select one or more deactivated users and click **Delete**.

You can’t restore personal tags after you delete them.

#### See Also

- [Topics and Tags Settings](https://help.salesforce.com/s/articleView?id=platform.customize_tags.htm&release=264.0.0&type=5 "Topics on objects allow users to add topics to records so they can organize them by common themes. With Chatter enabled, users can also see related posts and comments. Enabling topics for an object disables public tags on records of that object type. Personal tags aren’t affected.")