---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c98cd31e293dc862431fd43563ede49801594bf6565ee446d003784e21ef8d0b
title: Soft Limits of Account Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_account_plan_soft_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_account_plan_soft_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 445d30041f97e445581f2a3e2d5b1576fee30fd0dce1e6afdce5da48cfc27bd8
description: Find the recommended soft limits for account plan-related configurations, such as the number of KPIs, planning products, claims, and manual inputs allowed per sales org per year.
products:
  - Consumer Goods
release: "264"
---
# Soft Limits of Account Plan

Find the recommended soft limits for account plan-related configurations, such as the number of KPIs, planning products, claims, and manual inputs allowed per sales org per year.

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

Although an account plan object doesn’t exist, all limits mentioned here are valid for a year.

The soft limits for an account plan depend on multiple parameters. For example, an account plan's performance depends on whether the Read KPIs are fetched from daily or weekly tables.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d60542e69">Technical Name</th>
            <th class="slds-cell-wrap" scope="col" id="d60542e72">Dimension</th>
            <th class="slds-cell-wrap" scope="col" id="d60542e75">Description</th>
            <th class="slds-cell-wrap" scope="col" id="d60542e78">Soft Limit per org</th>
            <th class="slds-cell-wrap" scope="col" id="d60542e81">Validated?</th>
            <th class="slds-cell-wrap" scope="col" id="d60542e85">Comments</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d60542e69">KpiSetMaxKPIPlan</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d60542e72">
              <p>KPIs in a KPI Set</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d60542e75">
              <p>The number of KPIs that can be configured in the KPI set for the Account Plan.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d60542e78">130</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d60542e81">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d60542e85">
              <p>130 KPIs to cover all types or combinations (plan, actual, LE, base, incremental, and so
                on).</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This is a hard limit (validated) and the limit value can’t be changed.</div>
                </div>
              </div>

            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d60542e69">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d60542e72">
              <p>KPIs Displayed per Account Plan</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d60542e75">
              <p>The number of KPIs that can be shown in one view of the Account Plan.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d60542e78">70</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d60542e81">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d60542e85">
              <p>Up to 70 KPIs are shown at a time in the Account Plan.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d60542e69">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d60542e72">
              <p>KPIs Hidden per Account Plan</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d60542e75">
              <p>The number of KPIs used to calculate the displayed KPIs.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d60542e78">30</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d60542e81">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d60542e85">
              <p>Up to 30 KPIs can be used for back-end calculations to show the KPIs in account plan.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d60542e69">KpiSetMaxWritebackKPIPlan</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d60542e72">
              <p>Writeback KPIs per Account Plan</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d60542e75">
              <p>The number of KPIs used to store data for reporting or aggregation purposes.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d60542e78">70</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d60542e81">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d60542e85">
              <p>Up to 70 KPIs are stored in the database for reporting and aggregation.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d60542e69">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d60542e72">
              <p>Planning Products</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d60542e75">
              <p>The number of planning products per planning account.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d60542e78">1,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d60542e81">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d60542e85">
              <p>1,000 planning products in the account plan, accounts with baselines and promotions or
                both and New Product Developments (NPDs) with only manual entries.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d60542e69">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d60542e72">Promotions</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d60542e75">
              <p>The number of promotions per account.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d60542e78">1,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d60542e81">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d60542e85">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d60542e69">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d60542e72">Claims</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d60542e75">
              <p>The total number of claims per sales org per year.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d60542e78">500,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d60542e81">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d60542e85">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d60542e69">AccountPlanCategoryMaxManualInputs</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d60542e72">
              <p>Maximum number of manual inputs
              </p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d60542e75">
              <p>The maximum number of manual inputs allowed
                BP.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d60542e78">100,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d60542e81">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d60542e85">
              <p>Up to 5,000 manual inputs are allowed per account plan category in a Customer Business
                Plan.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d60542e69">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d60542e72">
              <p>Editable KPIs in CBP</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d60542e75">
              <p>The maximum number of editable KPIs allowed in a Customer Business Plan.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d60542e78">50</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d60542e81">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d60542e85">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d60542e69">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d60542e72">Allowed categories in a CBP</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d60542e75">The maximum number of products categories allowed in a CBP.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d60542e78">20</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d60542e81">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d60542e85">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d60542e69">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d60542e72">
              <p>Maximum number of products per category in CBP</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d60542e75">
              <p>The maximum number of products per category allowed in a Customer Business Plan.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d60542e78">1,700</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d60542e81">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d60542e85">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d60542e69">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d60542e72">Total allowed products in CBP</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d60542e75">Total number of products allowed in a CBP across categories</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d60542e78">3,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d60542e81">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d60542e85">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d60542e69">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d60542e72">
              <p>KPIs per subset in CBP</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d60542e75">
              <p>The maximum number of KPIs per subset in a Customer Business Plan.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d60542e78">100</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d60542e81">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d60542e85">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d60542e69">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d60542e72">
              <p>Read KPIs per subset in CBP</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d60542e75">
              <p>The maximum number of Read KPIs per KPI subset in a Customer Business Plan.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d60542e78">50</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d60542e81">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d60542e85">—</td>
          </tr>
        </tbody></table>