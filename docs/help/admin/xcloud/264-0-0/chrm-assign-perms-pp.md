---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21d6cc320aee9b72a7c43c18aab8ed1bd5f3320782c652322027c67c679e6668
title: Assign Permissions Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm-assign-perms-pp.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm-assign-perms-pp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c58ecb7fa43f1632f53a5d2fe225ed5ad4cd489e6309f2d894e1ac9d09db221e
description: Give your admins access to Price Protection by assigning a permission set license and permission sets to them. With this license, users can access Price Protection features and objects such as Price Protection Execution Line items, Product Detected Price Changes, and Rebate Claims.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Assign Permissions Sets

Give your admins access to Price Protection by assigning a permission set license and permission sets to them. With this license, users can access Price Protection features and objects such as Price Protection Execution Line items, Product Detected Price Changes, and Rebate Claims.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions with Price Protection enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27966e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27966e63 ">To assign permission sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27966e63 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

## List of Permission sets and Permission set Licences for Price Protection

Review the list of the permissions and permissions set licences required to create and execute Price Protection programs.

 
| License | description |
| --- | --- |
| Price Protection | Grants uers access to Price Protection. |
| Price Protection for Experience Cloud | Grants Experience Cloud users access to Price Protection. |
| Price Protection for Standard Users | Grants standard users access to Price Protection. |

  
| Persona | permission set | what they do |
| --- | --- | --- |
| Admin | Price Protection Admin User | Grants admin users access to create and process price protection. |
| Claim Analyst | Price Protection Claim Analyst User | Grants claim analysts access to create and process price protection programs. |
| Experience Cloud User | Price Protection for Experience Cloud Users | Grants partners access to create and process price protection programs. |
| Standard User | Price Protection for Standard Users | Grants standard users access to create and process price protection programs |

## Assign Price Protection Permissions

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select the user you want to assign the permission set license to.
3. In the Permission Set License Assignments related list, select **Edit Assignments**.
4. Enable Price Protection Admin user, and click **Save**.
5. In the Permission Set Assignments section, click **Edit Assignments**, and add **Price Protection**.

## Assign Permissions to Integration User

Assign Price Protection permission sets to data integration users to grant them access to Price Protection-related entities and objects within Data Processing Engines (DPEs).