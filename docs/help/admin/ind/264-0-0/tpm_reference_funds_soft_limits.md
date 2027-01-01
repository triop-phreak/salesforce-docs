---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7329aaddba84ab076f5f32ec970c1ccb211b14b7f67140b92d8804f3d82d7c85
title: Soft Limits of Funds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_funds_soft_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_funds_soft_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fcee6ec793bc29778ee87de7262d3527c9d0edb95c04a46111348d122a6b967
description: Lists the soft limits for fund-related objects, such as the number of multi-fund transactions or KPIs allowed per fund, and whether each limit is enforced.
products:
  - Consumer Goods
release: "264"
---
# Soft Limits of Funds

Lists the soft limits for fund-related objects, such as the number of multi-fund transactions or KPIs allowed per fund, and whether each limit is enforced.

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

Use funds while running trade promotions so that users can use funds to manage the movement of money.

Money movement is facilitated in TPM by multi-fund transactions. Multi-fund transactions reflect transactions through their relationship to funds.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d22989e69">Technical Name</th>
            <th class="slds-cell-wrap" scope="col" id="d22989e72">Dimension</th>
            <th class="slds-cell-wrap" scope="col" id="d22989e75">Description</th>
            <th class="slds-cell-wrap" scope="col" id="d22989e78">Soft Limit per org </th>
            <th class="slds-cell-wrap" scope="col" id="d22989e81">Validated?</th>
            <th class="slds-cell-wrap" scope="col" id="d22989e85">Comments</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d22989e69">
              <p>— </p>
            </td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d22989e72">
              <p>Multi-Fund Transactions per Fund</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d22989e75">
              <p>Number of multi-fund transactions that can be associated with a fund.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d22989e78">200</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d22989e81">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d22989e85">
              <p>Initial Deposit, Adjustment, and Transfer are multi-fund transactions that reference the
                fund per year.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d22989e69">
              <p>KpiSetMaxKPIFund </p>
            </td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d22989e72">
              <p>KPIs in a KPI Set</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d22989e75">
              <p>Number of KPIs that can be configured in the KPI Set for a fund.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d22989e78">30</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d22989e81">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d22989e85">
              <p>Up to 30 KPIs to cover all types or combinations (plan, actual, LE, base, incremental, and
                so on).</p>
            </td>
          </tr>
        </tbody></table>