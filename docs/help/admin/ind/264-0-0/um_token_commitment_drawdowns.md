---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a2614fc09a51e7aac7a8454aa39d933fb9ca1b716e31dace33852976d22ce95
title: Token Commitment Drawdowns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_token_commitment_drawdowns.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_token_commitment_drawdowns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f12910f9b01a5509c18a4d2b847f992b8cda67214456f23e1614983960637ee7
description: The consumption process for token commitments uses a two-step rating procedure. The process in the first step converts usage to tokens, and then in the second step, tokens to currency.
products:
  - Revenue Cloud
release: "264"
---
# Token Commitment Drawdowns

The consumption process for token commitments uses a two-step rating procedure. The process in the first step converts usage to tokens, and then in the second step, tokens to currency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

## Step 1: PPU (Points Per Unit) - Usage to Token Conversion

- Transaction journal records are aggregated to generate a usage summary for each resource within the billing period.
- Consumption is drawn from the earliest expiring usage entitlement bucket associated with the anchor product, or from the grants provided by commitments.
- The discount provided by the commitment is applied to the anchor's base rate to calculate the token charge for any overages.
- The tokens are calculated for each resource and added to the Usage Summary.

## Step 2: PPP (Price Per Point) - Token to Currency Conversion

- Calculated PPU charges are aggregated across all resources to generate a row for the token resource in the usage summary.
- Tokens are drawn from the earliest expiring usage entitlement bucket for tokens associated with the anchor, or from the commitments.
- The token overages are rated into a real currency value, and then a liable summary is generated for invoicing. The resulting invoice shows the tokens or credit points rated in the final currency.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example A customer buys a Data Cloud Premium product with these configurations.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113528e113">Product</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113528e116">Resource</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113528e119">Anchor Rate</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113528e122">Commit Rate</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113528e125">CommitTment</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Product" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d113528e113 ">Data Cloud Premium</td>

                <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e116 ">Data Credits</td>

                <td data-label="Anchor Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e119 ">$5 per credit</td>

                <td data-label="Commit Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e122 ">$2.5 per credit (PPP)</td>

                <td data-label="CommitTment" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e125 ">1,000 credits per month</td>

              </tr>
              <tr class="">
                <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e116 ">API Calls</td>

                <td data-label="Anchor Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e119 ">3 credits per API Call (PPU)</td>

                <td data-label="Commit Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e122 ">3 credits per API Call (PPU)</td>

                <td data-label="CommitTment" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e125 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e116 ">Storage</td>

                <td data-label="Anchor Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e119 ">5 credits per GB (PPU)</td>

                <td data-label="Commit Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e122 ">5 credits per GB (PPU)</td>

                <td data-label="CommitTment" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e125 ">&nbsp;</td>

              </tr>
            </tbody>
          </table>

The customer consumes 200 API Calls and 25 GB of storage in the first month. Here’s how the consumption is calculated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113528e198">Resource</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113528e201">Consumption</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113528e204">Bucket Balance</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113528e207">Overage</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e198 ">API Calls</td>

                <td data-label="Consumption" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e201 ">
                  <p>200 API Calls</p>
                  <p style="margin-bottom:0;">200 x 3 = 600 credits</p>
                </td>

                <td data-label="Bucket Balance" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e204 ">&nbsp;</td>

                <td data-label="Overage" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e207 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e198 ">Storage</td>

                <td data-label="Consumption" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e201 ">
                  <p>25 GB</p>
                  <p style="margin-bottom:0;">25 x 5 = 125 credits</p>
                </td>

                <td data-label="Bucket Balance" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e204 ">&nbsp;</td>

                <td data-label="Overage" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e207 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e198 ">Data Credits</td>

                <td data-label="Consumption" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e201 ">725 credits</td>

                <td data-label="Bucket Balance" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e204 ">275 credits</td>

                <td data-label="Overage" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e207 ">Nil</td>

              </tr>
            </tbody>
          </table>

In the second month, consumption grew to 800 API Calls and 30-GB storage. So, here’s how the consumption is calculated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113528e280">Resource</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113528e283">Consumption</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113528e286">Bucket Balance</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113528e289">Overage</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e280 ">API Calls</td>

                <td data-label="Consumption" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e283 ">
                  <p>800 API Calls</p>
                  <p style="margin-bottom:0;">800 x 3 = 2400 credits</p>
                </td>

                <td data-label="Bucket Balance" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e286 ">&nbsp;</td>

                <td data-label="Overage" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e289 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e280 ">Storage</td>

                <td data-label="Consumption" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e283 ">
                  <p>30 GB</p>
                  <p style="margin-bottom:0;">30 x 5 = 15 credits</p>
                </td>

                <td data-label="Bucket Balance" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e286 ">&nbsp;</td>

                <td data-label="Overage" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e289 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e280 ">Data Credits</td>

                <td data-label="Consumption" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e283 ">2550 credits</td>

                <td data-label="Bucket Balance" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e286 ">1000-2550=-1550</td>

                <td data-label="Overage" class="slds-cell-wrap" style="vertical-align:top;" headers="d113528e289 ">Overage by 1550 credits</td>

              </tr>
            </tbody>
          </table>

The consumption leads to an overage of 1550 credits. The commitment policy specifies that after the commitment is fulfilled the bounded targeted rates apply. Therefore, the amount that the customer is liable to pay is $7750 (1550 x $5).