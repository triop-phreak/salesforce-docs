---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1626b79943add71040fb97f096d283a0d8a0a236095e90cc841f4fc6ac20be8
title: See the Promotion P&L View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_promotion_summary_sheet_promotion_p_l.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_promotion_summary_sheet_promotion_p_l.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f19b4974a3577513bb24a0bdbe90caac457cf6336ce30869f2504842557f298
description: The Promotion P&L view shows a promotion's KPI values by week and total, broken down by tactic, product group, and product, with rows for predicted, manually overridden, and effective values.
products:
  - Consumer Goods
release: "264"
---
# See the Promotion P&L View

The Promotion P&L view shows a promotion's KPI values by week and total, broken down by tactic, product group, and product, with rows for predicted, manually overridden, and effective values.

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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note If the phase of a promotion is either Preparation or Canceled, the Promotion P&L view doesn’t show any information about the promotion.

The Promotion P&L view shows the weekly values of a promotion's key performance indicators (KPIs) for each week of the promotion period and the total value for the entire promotion period. To configure the KPIs that you want to show, associate a KPI set with the promotion template.

The Promotion P&L view shows these columns.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d48288e65">Label</th>
        <th class="slds-cell-wrap" scope="col" id="d48288e68">Description</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Label" headers="d48288e65">KPI</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d48288e68">
          <p>Description of the KPI definition that belongs to the KPI set associated with the promotion
            template. The system uses the description in the language that's configured for the user. </p>
          <p>The Promotion P&amp;L view shows a separate row for each KPI. The KPIs are shown in the same
            order as they’re defined in the file.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Label" headers="d48288e65">Total</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d48288e68">Total value of the KPI for the weeks that are included in the promotion.
          <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
            <div class="slds-media slds-media_responsive">
              <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
              <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> For&nbsp;Editable&nbsp;and&nbsp;Editable Calculated&nbsp;KPIs, when the&nbsp;Fixed Totals&nbsp;option is selected,
                the￼&nbsp;<a name="tpm_concept_promotion_summary_sheet_promotion_p_l__image_bnw_bnc_nsb"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="tpm_concept_promotion_summary_sheet_promotion_p_l__image_bnw_bnc_nsb" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/pss_icon.png" alt="icon"></span> icon appears
                adjacent to all&nbsp;Total&nbsp;fields in which a value has been entered manually, indicating that the
                value of all such fields is fixed. However, if you edit a value above an icon, the icon
                appears only in the edited level because values at the lower levels are
                recalculated.</div>
            </div>
          </div>
          <p>For&nbsp;Editable&nbsp;and&nbsp;Editable Calculated&nbsp;KPIs, the system shows the&nbsp;icon
            adjacent to all fields in which a value has been entered or edited manually. However,
            for&nbsp;Compound&nbsp;KPIs, this icon is shown only for the main KPI and not for child KPIs—even if the
            child KPI is configured as&nbsp;Editable&nbsp;or&nbsp;Editable Calculated.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Label" headers="d48288e65">Week 1 - Week 52 / Custom Period 1 - Custom Period&nbsp;n</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d48288e68">
          <p>Weeks or custom periods that the promotion includes.</p>
          <p>The weeks are shown in Week/Year format. For example, week 26 of 2021 appears as 26/2021.
            The calculation of promotion weeks depends on the First Day Of Week and First Week Of Year
            settings for the sales org to which the promotion template belongs. If you activate a custom
            calendar for the sales org, these columns show the custom periods in Custom Period/Year
            format. For example, the custom period 26 of 2021 appears as 26/2021. The system determines
            the month's starting calendar period and day based on the custom periods defined in the custom
            calendar.</p>
          <p>The values are populated only for those weeks or custom periods for which at least one day
            of the week or custom period falls under the time scope of the KPI, and the remaining weeks or
            custom periods are unavailable.</p>
          <p>You can configure the columns for KPIs of the record type Calculated to show cumulative
            values. Select the Total Calculation Cumulative field of the KPI definition as On.</p>
        </td>
      </tr>
    </tbody></table>

You can use the tree structure in the Promotion P&L view to expand and collapse intermediate levels (rows). In the collapsed form, each row in the grid represents a KPI and shows the total and weekly values of that KPI at the promotion level. The order in which the KPIs appear depends on the sort order defined for the KPI definitions in the KPI set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note To view data that extends beyond a page, use the horizontal scroll bar. The first two columns are fixed, while you can scroll through the remaining columns.

This table explains the levels that are available in the Promotion P&L view.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d48288e140">Level</th>
        <th class="slds-cell-wrap" scope="col" id="d48288e143">Level Name</th>
        <th class="slds-cell-wrap" scope="col" id="d48288e146">Description</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Level" headers="d48288e140">0</td>
        <td class="slds-cell-wrap" data-label="Level Name" headers="d48288e143">KPI</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d48288e146">Total and weekly values at the KPI level. The KPI values are shown according to the
          round value that's defined in the KPI definition.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Level" headers="d48288e140">1</td>
        <td class="slds-cell-wrap" data-label="Level Name" headers="d48288e143">Tactic</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d48288e146">
          <p>Total and weekly KPI values for each tactic that's included in the current promotion.</p>
          <p>The tactics are sorted alphabetically. The tactics that are added, but not saved to the
            promotion, are also considered.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Level" headers="d48288e140">2</td>
        <td class="slds-cell-wrap" data-label="Level Name" headers="d48288e143">Product Group</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d48288e146">Total and weekly KPI values at any four of these levels of the product hierarchy (in
          addition to the product level): <ul>
            <li>Category</li>
            <li>Sub Category</li>
            <li>Brand</li>
            <li>Sub Brand</li>
            <li>Product Price Group</li>
          </ul>
          <p>Use the Product Level filter to select the levels that you want to show in the
            Promotion P&amp;L view. However, the system aggregates the product groups based on the&nbsp;parent
            relation&nbsp;(defined in the products) and&nbsp;Used Reference Date.</p>
          <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
            <div class="slds-media slds-media_responsive">
              <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
              <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The system sorts product
                groups alphanumerically based on Description 1 in the language configured for the current
                user. The product groups that are added, but not saved to the tactics, are also
                considered.</div>
            </div>
          </div>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Level" headers="d48288e140">3</td>
        <td class="slds-cell-wrap" data-label="Level Name" headers="d48288e143">Product</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d48288e146">
          <p>Total and weekly KPI values for each product.</p>
          <p>Valid products are products that are valid at that specific time. If a promotion is
            committed, all products are retained even if they become invalid. As a result, you can add
            only new products to committed promotions but the existing ones can’t fall out.</p>
          <p>Even if they become invalid, all the existing products are available to show and to
            calculate committed promotions. However, only valid products are shown and considered for
            calculation for promotions in any other phase. This is applicable only for promotions with the
            condition creation feature enabled.</p>
        </td>
      </tr>
    </tbody></table>

If the Value Type field of the corresponding KPI definition is selected as Percentage, the system shows the KPI values with a % symbol.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note You can filter the KPIs and product groups that you want to show in the Promotion P&L view.

You can also configure the page to show consumption and shipment values of the KPIs. You can configure these rows (each as an individual KPI) for every KPI to show at either the product level or product group level:

- Predicted: The page obtains the values in this row from Processing Services. These are the predicted KPI values for the promotion period. These are KPIs of the type Read or Calculated.
- Override: This row appears for Editable KPIs. Ensure that you manually enter values in this row.
- Effective: This row contains values from either the Predicted or Override row. The values in the Override row have precedence over Predicted values. The page uses Effective values to calculate promotion KPIs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note The page automatically refreshes whenever you want to show the most recent values. The system shows a refresh icon next to the Maximize button when the grid is refreshing. You can edit the grid while it’s refreshing. However, until the grid is refreshed, the system disables the Save & Refresh and Done buttons.

If the Consider BOMs option is selected in the BOM Handling field of a promotion template:

1. The BOM header products are shown with a collapsible arrow mark (by default collapsed). BOM component products are visible when the BOM header product is opened from a collapsed state, such that:
    - All products that are assigned as product part to one of the valid BOM header products
    - No restriction due to KAM status or Account Product List for the BOM component products
    - If a BOM component product is excluded from the promotion as standard product, it’s still valid
2. The Promotion P&L displays an additional column BOM (between Product Code and Product Description columns), with a bold check mark for all BOM header products and normal check mark for all BOM component products.