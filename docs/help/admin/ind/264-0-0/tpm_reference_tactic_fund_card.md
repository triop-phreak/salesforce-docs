---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e1ab76a43cb35e019d4cf9c9f5761145d2ed5fd9bc44d599c257f3878b5a9c0
title: Tactic Funds Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_tactic_fund_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_tactic_fund_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf89f7d8641b067e82fbe0687eebcacd5b4e63e93e83b3fe0e3e4fe945bf1b66
description: The Tactic Funds card on a promotion tactic summarizes linked funds and their KPIs. Its visibility, customization, and refresh behavior depend on the promotion template and fund auto-determination settings.
products:
  - Consumer Goods
release: "264"
---
# Tactic Funds Card

The Tactic Funds card on a promotion tactic summarizes linked funds and their KPIs. Its visibility, customization, and refresh behavior depend on the promotion template and fund auto-determination settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

The Tactic Funds card manages the assignment of funds to tactics. It appears on the details section of the Promotion tactic only if it’s enabled for the corresponding promotion template. Apart from enabling and disabling the card at the promotion template level, you can control the visibility of this card via the Edit and Access (E&A) rights.

By default, the Tactic Funds card shows a brief summary of the linked funds through the:

- Fund Description (includes a hyperlink to the Details section of the linked fund)
- Tactic Funds (Plan Spend, Funding Percent, LE Spend, Liabilities, OI Costs) fields
- Funds (Available to Plan, Current Budget) fields

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note For all the attributes that the Tactic Funds card shows, if the anchor type of the fund template is Customer, the system considers the values that are defined at either the tactic or total level. However, if the anchor type of the fund template is Customer Product, the system considers the values that are defined at the product level (Brand or Category) at which the fund is anchored (product anchor level of the fund template).

You can further customize the columns in the Tactic Funds card to show Promotion KPIs and additional attributes of the fund and tactic fund objects. The system determines the behavior of each column in the Tactic Funds card based on the configuration of the column attributes.

For KPIs of the source type KPI Map, the system determines the KPIs whose value is to be shown in the columns using KPI maps.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <tbody><tr class="">
          <td class="slds-cell-wrap">
            <p>If a KPI map&nbsp;of&nbsp;the type&nbsp;tactic&nbsp;fund is defined for the&nbsp;tactic&nbsp;and promotion templates,</p>
            <p>OR</p>
            <p>If a KPI map&nbsp;of the type&nbsp;tactic&nbsp;fund&nbsp;is defined only for the&nbsp;tactic&nbsp;template,</p>
            <p>OR</p>
            <p>If a KPI map of the type&nbsp;tactic&nbsp;fund&nbsp;is defined only for the promotion template,</p>
          </td>
          <td class="slds-cell-wrap">
            <p>the system shows the value of the corresponding KPI.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap">If none of the above conditions are met,</td>
          <td class="slds-cell-wrap">the system considers the default KPI map of type&nbsp;tactic&nbsp;fund&nbsp;and shows the value of
            the corresponding KPI.</td>
        </tr>
      </tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note The KPIs that the Tactic Funds card shows (as columns) must belong to the PromoUI subset that's added to the KPI set of the promotion, and they must be configured via KPI maps.

The behavior of the Tactic Funds card differs based on the status of the fund auto-determination feature. When fund auto-determination is enabled, the system automatically detects the tactic funds based on the selected fund template and updates the Tactic Funds card.

- If there’s a change in either the effective categories or effective brands of the included tactics, fund template of the tactics, tactics included or excluded (via the Included field in the tactic or the SPC), or Date From or Thru of the included tactics or the Commit Date of the promotion, the system refreshes the Tactic Funds card for all the included tactics on-the-fly to reflect the updated fund details.
- If there’s a change in the values of the promotion KPIs that the Tactic Funds card shows, the system refreshes the corresponding KPI values in the Tactic Funds card on-the-fly depending on the sourceType attribute of the column.

During a Tactic Funds card refresh, the system shows a spinner in the card. You can edit the tactic and promotion details when the Tactic Funds card is refreshing. However, until the  card is refreshed, the system disables the Save & Refresh and Done buttons and a tooltip appears on hovering over the buttons.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note

The system shows an empty Tactic Funds card with a message if the:

- Tactic is excluded from the promotion (via the Included checkbox in the tactic or SPC).
- System can’t find the relevant funds.

When fund auto-determination is disabled, the Tactic Funds card shows the Manage Funds button that you can use to link funds to the tactic manually. To learn more about how the tactic fund field values are calculated when fund auto-determination is disabled, see [Add a Fund to a Tactic](https://help.salesforce.com/s/articleView?id=ind.tpm_task_add_a_fund_to_a_tactic.htm&release=264.0.0&type=5 "Manually link one or more funds to a tactic using the Tactic Funds card, when fund auto-determination is disabled for your sales org.").

#### See Also

- [Error and Exception Handling during Fund Auto-Determination](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_error_and_exception_handling.htm&release=264.0.0&type=5 "Review the errors and exceptions that can occur during fund auto-determination when you save or close Smart UI promotions with the anchor type set to Customer or Customer Product.")