---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00bdfb662ac278cab9f059dc70be495bbf672dd9660f5243474fcfa3be10092d
title: Soft Limits of Trade Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_trade_calender_soft_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_trade_calender_soft_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7775cffb05246b312dc6cbf6bce14d66e4e7a6ec3bd859d3e5403dc99b400e3
description: Review the soft limits that apply to the Trade Calendar, including the maximum customers, promotions, and months that you can select in a view.
products:
  - Consumer Goods
release: "264"
---
# Soft Limits of Trade Calendar

Review the soft limits that apply to the Trade Calendar, including the maximum customers, promotions, and months that you can select in a view.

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

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d10115e60">Technical Name</th>
            <th class="slds-cell-wrap" scope="col" id="d10115e63">Dimension</th>
            <th class="slds-cell-wrap" scope="col" id="d10115e66">Description</th>
            <th class="slds-cell-wrap" scope="col" id="d10115e69">Soft Limit per org </th>
            <th class="slds-cell-wrap" scope="col" id="d10115e72">Validated?</th>
            <th class="slds-cell-wrap" scope="col" id="d10115e76">Comments</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d10115e60">TradeCalGroupingMaxCustomers</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d10115e63">
              <p>Group By: Customer</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d10115e66">The number of customers that can be selected in the trade calendar filter when
              the Group By option is selected as Customer.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d10115e69">20</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d10115e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d10115e76">
              <p>Up to 20 customers can be selected in the trade calendar filter when the Group By
                option is selected as Customer.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d10115e60">TradeCalGroupingMaxPromotions</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d10115e63">
              <p>Group By: Customer or Product</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d10115e66">The number of promotions that can be selected in the trade calendar filter when
              the Group By option is selected as Customer or Product.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d10115e69">5,500</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d10115e72">Yes*</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d10115e76">
              <div>
                <p>When the Group By option is selected as Customer or Product in the trade calendar
                  filter, the search for promotions is run in two steps:</p>
                <ol>
                  <li>Promotions are searched and the TradeCalGroupingMaxPromotions limit is
                    evaluated to ensure that the number of promotions doesn’t exceed 5,500. This
                    evaluation avoids any issues when this list is passed to AWS.</li>

                  <li>The promotions are filtered on AWS and the search result is returned. The
                    PromotionGroupMaxArtifacts limit is evaluated to ensure that the number of bars
                    that visualize the promotions in the trade calendar doesn’t exceed 1,000.</li>

                </ol>
              </div>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d10115e60">PromotionGroupMaxArtifacts</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d10115e63">
              <p>Artifacts per promotion group</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d10115e66">The maximum number of artifacts (promotion bars) that can be shown in the trade
              calendar when grouping by customer or product.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d10115e69">1000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d10115e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d10115e76">
              <p>See the Comments section of the TradeCalGroupingMaxPromotions limit for more
                details.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d10115e60">TradeCalGroupingMaxEventsPerYear</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d10115e63">
              <p>Mega Events per year</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d10115e66">The total number of mega events per year, which can be shown in the trade
              calendar.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d10115e69">30</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d10115e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d10115e76">
              <p>Up to 30 mega events can be selected to be shown in Trade Calendar per year.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d10115e60">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d10115e63">
              <p>Minimum number of months in Trade Calendar</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d10115e66">The minimum number of months that can be selected in the Trade Calendar
              filter.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d10115e69">3</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d10115e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d10115e76">
              <p>Select at least 3 months in the Trade Calendar filter.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d10115e60">TradeCalMaxNumberMonths</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d10115e63">
              <p>Maximum number of months in Trade Calendar</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d10115e66">The maximum number of months that can be selected in the Trade Calendar
              filter.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d10115e69">18</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d10115e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d10115e76">
              <p>Up to 18 months can be selected in the Trade Calendar filter.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d10115e60">TradeCalGroupingMaxProductLevels</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d10115e63">
              <p>Product Levels in Group By Customer or Product</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d10115e66">The number of product levels that can be shown in the trade calendar filter
              when the option Group By is selected as Customer or Product.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d10115e69">6</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d10115e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d10115e76">
              <p>Up to 6 product levels can be selected in the trade calendar filter when the option
                Group By is selected as Customer or Product.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d10115e60">AccountTradeCalendarMaxManagedProducts</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d10115e63">
              <p>Maximum number of products</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d10115e66">The maximum number of products that can be selected in Trade
              Calendar.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d10115e69">1,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d10115e72">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d10115e76">
              <p>The maximum number of products that can be selected in the product filter of Trade
                Calendar.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d10115e60">TradeCalMaxNumberSubAccounts</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d10115e63">
              <p>Maximum number of sub accounts</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d10115e66">The maximum number of sub accounts that can be selected in the Sub Account
              filter of Trade Calendar.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d10115e69">20</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d10115e72">Yes*</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d10115e76">
              <div>
                <p>Up to 20 sub accounts can be selected in the Sub Account filter of Trade
                  Calendar.</p>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This limit is applicable only when the Select Sub Accounts option
                      is selected for the corresponding view.</div>
                  </div>
                </div>
              </div>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d10115e60">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d10115e63">Maximum number of planning products</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d10115e66">The maximum number of planning products that can be selected in the Trade
              Calendar.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d10115e69">9000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d10115e72">—</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d10115e76">When adjusting the filters in a Trade Calendar, you can not select more than
              9000 planning products.</td>
          </tr>
        </tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note The \* denotes a hard limit whose value can’t be changed.

## Product Category Share Assignments

Use the `Enable_Optimized_PCS_Read` system setting to raise how many Product Category Share (PCS) assignments the Trade Calendar can load for one user. The setting is off by default. When it’s on, it applies to both Smart UI versions of the Trade Calendar.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important When this setting is on, the Trade Calendar loads Product Category Share fields required for access. The Trade Calendar doesn’t load custom Product Category Share fields used in customizations. Review those customizations before you turn on the setting.

Turning on the setting limits each user to 13,000 PCS assignments. That count includes assignments granted to the user directly and through public groups. When a user reaches or exceeds 13,000 assignments, the Trade Calendar shows a message stating that they reached the limit and prompts them to contact their Salesforce admin. Reduce their Product Category Share assignments so they can open the Trade Calendar again.

Turning on the setting doesn’t change access rules. It updates how the Trade Calendar loads PCS data to provide predictable performance and higher capacity. While the previous load behavior varies depending on data volume, turning on the setting ensures reliable loading up to 13,000 PCS assignments.

To turn on optimized loading, set the `Enable_Optimized_PCS_Read` system setting value to true, then reload the Trade Calendar. To turn it off, set the value to false or clear it.

If users hit the limit, reduce their Product Category Share assignments. For example, remove redundant grants or consolidate access through public groups.