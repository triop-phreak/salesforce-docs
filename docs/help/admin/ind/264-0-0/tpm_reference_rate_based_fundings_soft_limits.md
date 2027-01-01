---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb9a14f49c809789e2734cbeb380ad75fb52bbf2b86af7abfda51148b4f07837
title: Soft Limits of Rate-Based Fundings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_rate_based_fundings_soft_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_rate_based_fundings_soft_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f50f7d8694a9240e42b8b251f2ab9bf7d7ad843bfafd3bb7b334e1d9a61d53f
description: Rate-based fundings (RBFs) provide an alternative way to handle the management of trade budgets. RBFs ensure a fair distribution of the trade budget and better brand and category management.
products:
  - Consumer Goods
release: "264"
---
# Soft Limits of Rate-Based Fundings

Rate-based fundings (RBFs) provide an alternative way to handle the management of trade budgets. RBFs ensure a fair distribution of the trade budget and better brand and category management.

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
            <tr><th class="slds-cell-wrap" scope="col" id="d45215e60">Technical Name</th>
            <th class="slds-cell-wrap" scope="col" id="d45215e63">Dimension</th>
            <th class="slds-cell-wrap" scope="col" id="d45215e66"> Description</th>
            <th class="slds-cell-wrap" scope="col" id="d45215e69">Soft Limit per org </th>
            <th class="slds-cell-wrap" scope="col" id="d45215e72">Validated?</th>
            <th class="slds-cell-wrap" scope="col" id="d45215e76">Comments</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d45215e60">
              <p>KPISetMaxKPIRBF</p>
            </td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d45215e63">
              <p>KPIs in a KPI Set</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d45215e66">
              <p>The number of KPIs that can be configured in the KPI Set for RBFs.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d45215e69">30</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d45215e72">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d45215e76">
              <p>Up to 30 KPIs to cover all types and combinations (plan, actual, LE, base, incremental,
                and so on).</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d45215e60">
              <p>RBFLoaderMaxNumberOfRBFNightly</p>
            </td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d45215e63">
              <p>Rate-Based Fundings in Data Loader for nightly batch</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d45215e66">
              <p>The maximum number of RBFs that can be processed in Data Loader for nightly batch.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d45215e69">50,000 </td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d45215e72">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d45215e76">
              <p>Up to 50,000 RBFs can be processed for nightly batch in Data Loader.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d45215e60">
              <p>RBFLoaderMaxNumberOfRBFHourly</p>
            </td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d45215e63">
              <p>Rate-Based Fundings in Data Loader for hourly batch</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d45215e66">
              <p>The maximum number of RBFs that can be processed in Data Loader for hourly batch.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d45215e69">1,000 </td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d45215e72">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d45215e76">
              <p>Up to 1,000 RBFs can be processed for hourly batch in Data Loader.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d45215e60">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d45215e63">
              <p>Maximum number of manual inputs per rate-based fund</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d45215e66">
              <p>The maximum number of manual inputs allowed per RBF.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d45215e69">200</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d45215e72">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d45215e76">
              <p>Up to 200 manual inputs are allowed per RBF.</p>
            </td>
          </tr>
        </tbody></table>