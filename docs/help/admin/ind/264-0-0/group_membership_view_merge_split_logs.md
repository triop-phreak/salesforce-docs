---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e423bd96f13c175e2030eed1e31e0ee27e782311e3bc6ce6cc5d97be21730288
title: View Group Membership Merge and Split Logs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/group_membership_view_merge_split_logs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.group_membership_view_merge_split_logs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5d0db48a8eca19b7b9feae2f87f4d3a43a408b58a8f7abc57ea9595340357fd
description: When you combine two party relationship groups by using the Merge workflow, Decision Explainer logs the details of the groups and associates the logs with the merged group’s parent account. When you split a party relationship group by using the Split workflow, Decision Explainer logs the details of the current and split groups and associates the logs with the parent account of the current group.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# View Group Membership Merge and Split Logs

When you combine two party relationship groups by using the Merge workflow, Decision Explainer logs the details of the groups and associates the logs with the merged group’s parent account. When you split a party relationship group by using the Split workflow, Decision Explainer logs the details of the current and split groups and associates the logs with the parent account of the current group.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.group_membership_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Group Membership. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1342e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1342e64 ">To access the Decision Explainer API:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1342e64 "><a href="https://help.salesforce.com/s/articleView?id=ind.group_membership_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Group Membership. Then learn about how your product handles permissions and how to assign them.">View
                permissions information</a>.</td>

          </tr>
        </tbody>
      </table>

1. To view the Decision Explainer logs for Merge, find the record ID of the merged group’s parent account. To view the Decision Explainer logs for Split, find the record ID of the current group’s parent account.
2. Retrieve the logs by making a GET request to the /connect/decision-explainer/action-logs resource.
3. Specify these query parameters.
    
    | Parameter | Value |
    | --- | --- |
    | actionContextCode | The group’s parent account record ID  |
    | applicationSubType | PtyRelaGrp |
    | applicationType | PublicSector |
    | processType | GroupAudit |

#### See Also

- [_Developer Documentation_: Action Logs (GET, POST)](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_get_create_action_logs.htm)