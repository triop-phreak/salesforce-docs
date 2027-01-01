---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 829a5c7b8c3ea83ac9eddec7b0016322b1538edbc4eebc080ad040185d43ee45
title: Enable Consolidation of Fixed-Type, Non-Qualifying Points of Members in Batches
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/enable_points_consolidation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.enable_points_consolidation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f6d68ab72141f856a4ddf98e16b23d2cdd55ce5358b7a218e62fb810e240cd5
description: You can choose to consolidate member points in batches. After points are credited to members, you can run a Data Processing Engine definition to consolidate members’ fixed-type, non-qualifying points. You can run another Data Processing Engine definition to expire members’ fixed-type, non-qualifying points. When you enable this setting, the system adds two template Data Processing Engine definitions to your org.
products:
  - Loyalty Management
release: "264"
---
# Enable Consolidation of Fixed-Type, Non-Qualifying Points of Members in Batches

You can choose to consolidate member points in batches. After points are credited to members, you can run a Data Processing Engine definition to consolidate members’ fixed-type, non-qualifying points. You can run another Data Processing Engine definition to expire members’ fixed-type, non-qualifying points. When you enable this setting, the system adds two template Data Processing Engine definitions to your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58803e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58803e66 ">To enable consolidation of member points:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58803e66 "><a name="enable_points_consolidation__ul_q1l_nns_5cc"><!-- --></a>
              <ul id="enable_points_consolidation__ul_q1l_nns_5cc">
                <li>System Administrator</li>

                <li>Loyalty Management</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Loyalty Management, and then select **Loyalty Management Settings**.
2. Turn on Consolidate members’ fixed non-qualifying points in batches.

After you enable the setting, these template Data Processing Engine definitions become available in your org.

 
| Template | Use |
| --- | --- |
| Aggregate Fixed Non-Qualifying Points in Expiration Ledgers | To consolidate members' fixed-type, non-qualifying points. |
| Expire Fixed Non-Qualifying Points Using Aggregated Expiration Ledgers | To expire members' fixed-type, non-qualifying points. |

#### See Also

- [_Salesforce Help_: Consolidate and Expire Fixed-Type, Non-Qualifying Points](https://help.salesforce.com/s/articleView?id=xcloud.consolidated_fixed_non_qualifying_points.htm&release=264.0.0&type=5 "Automate the consolidation and expiry of fixed-type, non-qualifying points of members. You can consolidate members' points in the Loyalty Aggregated Point Expiration Ledger object in real time or in batches. By aggregating non-qualifying points in the Loyalty Aggregated Point Expiration Ledger object, you can decouple the points expiration process from the Loyalty Ledger records.")