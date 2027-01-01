---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49ed93a192f2e7a88f1c2c0b64699a3629f6dce0900b6850a92d0dddb2241791
title: Disable Opportunity Teams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/teamselling_disabling.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.teamselling_disabling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90edae16bcd7726700f07feb0c4f2dcd47c8d1bafcb9201223b5ac6dcbf5d69e
description: If you’re not using team selling and you don’t want to retain opportunity team data, you can disable opportunity teams.
products:
  - Sales Cloud
release: "264"
---
# Disable Opportunity Teams

If you’re not using team selling and you don’t want to retain opportunity team data, you can disable opportunity teams.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46315e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46315e53 ">To disable opportunity teams:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46315e53 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Before disabling opportunity teams, do the following.

- Disable opportunity splits.
- Delete all custom fields, custom buttons and links, page layouts, validation rules, Apex triggers, and workflow rules that you’ve added to opportunity teams.
- Delete all custom reports that include opportunity team information.
- Uninstall Apex packages that use opportunity teams.
- Remove team members referenced in your Apex code.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_warning.png)

Warning Disabling opportunity teams is an irreversible process, permanently removing all teams from opportunities, deleting all default opportunity teams, and removing the Opportunity Team related list from all page layouts.

1. In Setup, use the Quick Find box to find **Opportunity Team Settings**.
2. Select **Disable Team Selling**.

#### See Also

- [Disable Opportunity Splits](https://help.salesforce.com/s/articleView?id=sales.teamselling_opp_splits_disable.htm&release=264.0.0&type=5 "If you’re not using opportunity splits and you don’t want to retain the data, you can disable the feature.")