---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6768f23b3f4bf97684a2f468285707dfc67aa460d5ecd8ee7126059bb2894b27
title: Disable Account Teams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/accountteam_disable.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.accountteam_disable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 844b0a901894d1520a52b217ec86ed333abfc4838c8ece824c2fe89c40ba640e
description: If your account reps aren’t using account teams and you don’t want to retain account team data, you can disable account teams.
products:
  - Sales Cloud
release: "264"
---
# Disable Account Teams

If your account reps aren’t using account teams and you don’t want to retain account team data, you can disable account teams.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58008e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58008e53 ">To disable account teams:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58008e53 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Before disabling account teams, do the following:

- Delete all custom fields, custom buttons and links, page layouts, validation rules, Apex triggers, and workflow rules that you’ve added to account teams.
- Delete all custom reports that include account team information.
- Uninstall Apex packages that use account teams.
- Remove account team members referenced in your Apex code.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_warning.png)

Warning Disabling account teams is an irreversible process, permanently removing all teams from accounts, deleting all default account teams, and removing the Account Team related list from all page layouts.

1. In Setup, use the Quick Find box to find **Account Teams**.
2. Select **Disable Account Teams**.

#### See Also

- [Customize Fields](https://help.salesforce.com/s/articleView?id=platform.customize_fields.htm&type=5&language=en_US)
- [Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=platform.customize_enterprise.htm&type=5&language=en_US)
- [Build a Report in Lightning Experience](https://help.salesforce.com/s/articleView?id=analytics.reports_build_lex.htm&type=5&language=en_US)
- [Validation Rules](https://help.salesforce.com/s/articleView?id=platform.fields_about_field_validation.htm&type=5&language=en_US)
- [Define Apex Triggers](https://help.salesforce.com/s/articleView?id=platform.code_define_trigger.htm&type=5&language=en_US)
- [Workflow Rules](https://help.salesforce.com/s/articleView?id=platform.customize_wf.htm&type=5&language=en_US)