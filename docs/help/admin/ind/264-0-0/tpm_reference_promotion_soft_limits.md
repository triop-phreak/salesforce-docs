---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a74305e1ea2fdf87014ec2fb74f43f96a823a6291c7ec322beb4fbe089635d5
title: Soft Limits of Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_promotion_soft_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_promotion_soft_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b3705d578edf7ae2e71e694efaa2801931dfdbee7859142f8e7f4b68b70df67
description: See the soft limits for promotion.
products:
  - Consumer Goods
release: "264"
---
# Soft Limits of Promotion

See the soft limits for promotion.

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
            <tr><th class="slds-cell-wrap" scope="col" id="d18188e60">Technical Name</th>
            <th class="slds-cell-wrap" scope="col" id="d18188e63">Dimension</th>
            <th class="slds-cell-wrap" scope="col" id="d18188e66">Description</th>
            <th class="slds-cell-wrap" scope="col" id="d18188e69">Soft Limit per org </th>
            <th class="slds-cell-wrap" scope="col" id="d18188e72">Validated?</th>
            <th class="slds-cell-wrap" scope="col" id="d18188e76">Comments</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">-</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Maximum number of months or periods in a promotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The maximum duration for a promotion is 18 months or periods.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">18</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">All dates specified within a promotion must fall within an 18 month or period
              time frame.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">PromotionFindingMaxNumberOfProducts</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Products per Promotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The number of products that can be used to find promotions based on promoted
              products (with process ID Getpromotionsbyproduct).</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">100</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Products used to find promotions based on promoted products.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">PromotionMaxActiveTactics</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Active Tactics per Promotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The number of active tactics that can be added to a promotion.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">15</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">A normal promotion is 2 tactics (one price and one lump sum) per promotion. The
              maximum is 15 active tactics per promotion.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">PromotionMaxNumberOfTactics</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Total Tactics per Promotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The total number of tactics (active and inactive) that can be added to a
              promotion. <p>Up to 15 inactive tactics can be added to a promotion for scenario
                planning. So up to 30 tactics (15 active and 15 inactive) can be added to a
                promotion.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">30</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes*</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">PromotionMaxManagedProducts</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Products in Manage Products</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The maximum number of products (Standard Products, BOM Header, and BOM
              Components) that can be added to a promotion using the manage products dialog either
              manually (fixed) or dynamically (using filters).</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">900</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Up to 900 products can be added to a promotion by considering these aspects:<a name="tpm_reference_promotion_soft_limits__ul_vzc_dzz_bfc"><!-- --></a>
              <ul id="tpm_reference_promotion_soft_limits__ul_vzc_dzz_bfc">
                <li>If the same product is added as both a standard product and a component, then
                  it’s counted twice.</li>

                <li>If the same product is added as a component in multiple headers, then it’s
                  counted as many times as it is added.</li>

              </ul>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Adjustment KPIs per Promotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The number of adjustment KPIs per promotion that are used for scenario
              planning.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">3</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Up to 3 adjustment KPIs to modify input (base, incremental, and total volume)
              for promotion scenario planning.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Comparison KPIs per Promotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The number of comparison KPIs per promotion that are used for scenario
              planning.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">15</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Up to 15 KPIs to review or analyze promotional scenarios.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">PromotionMaxNumberOfScenarios</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Promotion Scenarios per Promotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The number of promotion scenarios users can maintain and compare.<p>Up to 5
                promotion scenarios can be calculated and compared in promotion.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">5</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes* </td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Claims per Promotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The number of claims that can be added to a promotion.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">25</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Up to 25 claims per promotion.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Funds per Promotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The number of funds that can be added to all the tactics in a
              promotion.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">15</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Example for 15 funds per promotion is an LTA where you assign 15 categories with each
              having one category fund.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Funds per Claim or Tactic</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The number of funds that can be added per combination of Claim and
              Tactic.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">15</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Paying an LTA tactic (see funds per promotion).</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">PromotionMaxNumberSubAccounts</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Maximum number of sub accounts per promotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The maximum number of sub accounts that can be added to a promotion.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">20</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Up to 20 sub accounts can be added to a promotion.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">PromotionLoaderMaxNumberOfPromotions</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Promotion Scheduler</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The maximum number of promotions that can be scheduled for calculation with one
              request.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">1000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes*</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">PromotionPushMaxAccountLevels</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Customer Hierarchy in Push Promotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The number of customer hierarchy levels supported by push promotions.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">10</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Up to 10 hierarchy levels are supported by push promotions. For example,
              setting up a push promotion on level 1 and pushing it to level 10.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">KpiSetMaxKPIPromotion</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">KPIs in a KPI Set</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The number of KPIs that can be configured in the KPI Set for the
              promotion.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">130</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes*</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Up to 130 KPIs to cover all types or variation of spend (Accruals, OI spend,
              incremental KPIs, and so on).</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">KPIs Displayed per Promotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The number of KPIs shown per promotion.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">70</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Up to 70 KPIs are shown at a time in the promotion.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">KPIs Hidden per Promotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The number of KPIs used to calculate the KPIs shown.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">30</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Up to 30 KPIs can be used for back-end calculations to show the KPIs in the
              promotion.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">KpiSetMaxWritebackKPIPromotion</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Writeback KPIs per Promotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The number of KPIs used to store data for reporting or aggregation
              purposes.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">70</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Up to 70 KPIs are stored on the database for reporting and aggregation.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">KpiSetMaxEditEditCalcKPI</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Editable KPIs per KPI Set</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The number of Editable KPIs in a KPI Set.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">20</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Up to 20 Editable KPIs can be added in a KPI Set. This includes editable
              calculated KPIs.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">KpiSetMaxEditEditCalcKPIWithoutTactic</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Editable KPIs per KPI Set with object scope not as tactic</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The number of Editable KPIs in a KPI Set that don’t have tactic as the object
              scope.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">10</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Up to 10 Editable KPIs can be added in a KPI Set that don’t have tactic as the
              object scope. This includes Editable Calculated KPIs. <p>Object scope is the level at
                which a KPI is calculated or shown in the Promotion Summary Sheet.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">KpiSetMaxKPIPromotionScenarios</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">KPIs in promotion scenarios</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The maximum number of KPIs that can be assigned to the PromotionScenarios
              subset and therefore be shown in the scenario comparison.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">15</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">— </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">KpiSetMaxSubAccountsKPI</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Maximum number of Sub Accounts KPIs per KPI Set</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The maximum number of sub account KPIs that can be added to a KPI set for
              promotions that are relevant for sub accounts.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">10</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Up to 10 KPI Definitions with Data Load Consider Sub Account option selected
              can be added to a KPI Set for promotions that are relevant for sub accounts.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">PromotionPushMaxAccounts</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Maximum number of accounts in a Push Promotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The maximum number of accounts allowed in the Participating Customers card in a
              parent push promotion. You can't save a push promotion if you exceed this
              limit.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">600</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Consider these limitations when you plan and execute push promotions:<ul>
                <li>You can only create a parent push promotion for an account if the account has no
                  more than 600 sub accounts on the planning level.</li>

                <li>Each parent promotion can have a maximum of 600 child promotions.</li>

              </ul>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The limit of 600 participating customers per parent push
                      multi-level promotion planning (MLPP) promotion is fixed and isn't configurable
                      per sales org. To plan for more than 600 accounts, split the selection into
                      multiple parent push promotions of 600 or fewer participating customers each.
                      Choose each anchor so that no more than 600 accounts sit on the planning level
                      below it.</div>
                  </div>
                </div>
              </div>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Maximum number of read records during data aggregation from child to parent
              promotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The maximum number of records that can be read when data is aggregated from
              child promotions to the parent promotion.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">1,000,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Consider these scenarios during the push promotion process: <p>Example 1</p><a name="tpm_reference_promotion_soft_limits__ul_obf_bb1_cfc"><!-- --></a>
              <ul id="tpm_reference_promotion_soft_limits__ul_obf_bb1_cfc">
                <li>Child Promo: 60</li>

                <li>Tactic: 15</li>

                <li>Product: 50</li>

                <li>KPIs: 22</li>

              </ul>
              <p>Records: Scope = Promo tactic; 60×15×50×22 = 990,000</p>
              <p>Example 2:</p><a name="tpm_reference_promotion_soft_limits__ul_bdb_2c1_cfc"><!-- --></a>
              <ul id="tpm_reference_promotion_soft_limits__ul_bdb_2c1_cfc">
                <li>Child Promo: 60</li>

                <li>Product: 50</li>

                <li>KPIs: 22</li>

              </ul>
              <p>Records: Scope = Promo tactic; 60×50×22 = 996,000</p>
              <p>Example 3:</p><a name="tpm_reference_promotion_soft_limits__ul_vml_gc1_cfc"><!-- --></a>
              <ul id="tpm_reference_promotion_soft_limits__ul_vml_gc1_cfc">
                <li>Child Promo: 180</li>

                <li>Tactic: 5</li>

                <li>Product: 50</li>

                <li>KPIs: 20</li>

              </ul>
              <p>Records: Scope = Promo tactic; 180×5×50×20 = 900,000</p>
              <p>Example 4:</p><a name="tpm_reference_promotion_soft_limits__ul_pmg_kc1_cfc"><!-- --></a>
              <ul id="tpm_reference_promotion_soft_limits__ul_pmg_kc1_cfc">
                <li>Child Promo: 180</li>

                <li>Product: 50</li>

                <li>KPIs: 20</li>

              </ul>
              <p>Records: Scope = Promo tactic; 180×50×20 = 900,000</p>
              <p>All these scenarios
                are acceptable as the total number of records doesn’t exceed
                1,000,000.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">PromotionMaxManualInputs</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Maximum number of manual inputs per promotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The maximum number of manual inputs that are allowed per promotion.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">1,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">You can extend this limit only up to 5,000.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">— </td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Maximum promotions per Promotion Business Object API transaction</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The maximum number of promotions that can be grouped under one transaction
              during Promotion Business Object API operations.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">10,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes*</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Up to 10,000 promotions can be grouped under a single transaction during Promotion
              Business Object API operation.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">— </td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Maximum number of promotions that can be passed per call to the Ingest
              Promotion API.</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The maximum number of promotions that can be passed per call to the Ingest
              Promotions API.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">50</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes*</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">Up to 50 promotions can be passed per call to the Ingest Promotions API.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d18188e60">— </td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d18188e63">Display of anchor customers in the derive process</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d18188e66">The maximum number of anchor customers of the child promotion that are shown
              during the Derive Promotions process.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d18188e69">2,000 </td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d18188e72">Yes*</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d18188e76">This limit is based on the Maximum_Account_Hierarchy_Records system setting
              (Setup &gt; Custom Settings &gt; System Setting). If this setting is undefined, then
              by default, the system shows up to 100 anchor customers.</td>
          </tr>
        </tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note The \* denotes a hard limit whose value can’t be changed.