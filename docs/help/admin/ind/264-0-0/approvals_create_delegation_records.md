---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cb3b2671caa89e583356eb1d6dc8b24af35e355c95c5582780ee83218f3bd07
title: Create Approval Delegation Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_create_delegation_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_create_delegation_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec3802cf6bb225222a1f80d85d62881b2330dd00a01252c7d6edd1b71320da6f
description: Set up approval coverage by specifying who handles your approval responsibilities and for how long.
products:
  - Revenue Cloud
release: "264"
---
# Create Approval Delegation Records

Set up approval coverage by specifying who handles your approval responsibilities and for how long.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d201254e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201254e71 ">To create delegation records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201254e71 ">Create, Edit, and Delete on Approval Delegation</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Approvals**.
2. Open Manage Approval Delegations.
3. Click **New**.
4. In the Delegated From User field, select the user delegating their approvals.
5. In the Delegated To field, select the user, group, or queue that manages approvals on the reviewer's behalf.
6. In the Start Date field, enter the date and time when the delegation is active.
    
    The start date must be in the future.
7. In the End Date field, enter the date and time when the delegation expires.
    
    The end date must be later than the start date. If left blank, the delegation remains active indefinitely.
8. Enter your comments.
9. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note A reviewer can have only 1 active delegation at a time. To assign different delegates for different periods, create non-overlapping approval delegation records.

#### See Also

- [Considerations for Advanced Approval Delegations](https://help.salesforce.com/s/articleView?id=ind.approvals_delegation_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with approval delegation.")