---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bc135285316d595a375ffe6231fae762f391f33ed678c06f85efae0b09ac3c5
title: Manage Sales Users’ Access to Einstein Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_ai_for_all_setup_manage_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_ai_for_all_setup_manage_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28d4382bd809dd9935dcc2330bc61cedc567f8b9fd63525e18d14360f12b350a
description: Einstein Opportunity Scoring, which is part of the Sales Cloud Einstein product suite, is available to eligible customers at no extra cost. Access is available through the Sales Cloud Einstein For Everyone permission set. Review who has access to the permission set, what’s included, and how to manage user assignments.
products:
  - Sales Cloud
release: "264"
---
# Manage Sales Users’ Access to Einstein Features

Einstein Opportunity Scoring, which is part of the Sales Cloud Einstein product suite, is available to eligible customers at no extra cost. Access is available through the Sales Cloud Einstein For Everyone permission set. Review who has access to the permission set, what’s included, and how to manage user assignments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37206e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37206e69 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37206e69 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37206e69 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37206e69 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

The Sales Cloud Einstein For Everyone permission set is intended for users who don’t have a Sales Cloud Einstein license. For details about whether the permission set is available to you, contact your Salesforce account executive.

The Sales Cloud Einstein For Everyone permission set includes the following permissions.

  
| Permission | Description | Enabled by Default |
| --- | --- | --- |
| Use Einstein Opportunity Scoring | Lets users see opportunity scores, which indicate which deals are more likely to close. | Yes |
| View Opportunity Scoring Model Factors | Lets users see all factors used by Opportunity Scoring to build scoring models. Scoring models are used to score individual records. Users who can view model factors can sometimes see the object data and object-related data used to build the models, regardless of their sharing settings. | No. Clone the Sales Cloud Einstein For Everyone permission set, enable the permission, and assign the permission set to users. |

1. From Setup, enter Permission Sets in the Quick Find. Then, select **Permission Sets**.
2. Click the Sales Cloud Einstein For Everyone permission set.
3. Click **Manage Assignments**. Add and remove assignments, as needed.

#### See Also

- [Einstein Opportunity Scoring](https://help.salesforce.com/articleView?id=einstein_sales_opportunity_scoring.htm&language=en_US)
- [Set Up Einstein Opportunity Scoring for Sales Users](https://help.salesforce.com/s/articleView?id=sales.sales_ai_for_all_setup_overview.htm&release=264.0.0&type=5 "Einstein Opportunity Scoring, which is part of the Sales Cloud Einstein product suite, is available to eligible customers at no extra cost. Turn on Einstein and we take care of the rest.")
- [_Implementation Guide: Einstein Opportunity Scoring for Everyone_](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/sales_ai_for_everyone.pdf)