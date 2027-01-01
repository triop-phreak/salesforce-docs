---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a3837660972dd971dfe3be332e117b58a6f4163f84b36a44fe38c61185da277
title: DocGenPlus Add-On Licenses for Salesforce Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_metered_addon_license.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_metered_addon_license.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 864642aef7d70b96fc4c076af3e06a52e7196d586836ebd04c78226e4f80b8d0
description: The DocGenPlus add-on license supports usage-based document generation for standalone Sales Cloud, Service Cloud, and Field Services offerings. The usage-based licensing applies to customers who purchased Revenue Events Starter Pack SKU starting in Winter ‘26. For every document generation request, one Revenue Event is consumed.
products:
  - Salesforce Document Generation
release: "264"
---
# DocGenPlus Add-On Licenses for Salesforce Document Generation

The DocGenPlus add-on license supports usage-based document generation for standalone Sales Cloud, Service Cloud, and Field Services offerings. The usage-based licensing applies to customers who purchased Revenue Events Starter Pack SKU starting in Winter ‘26. For every document generation request, one Revenue Event is consumed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Bundling and Consumption Details

Understand how the DocGenPlus add-on is bundled, and applied across SKUs and customer types to ensure consistent licensing and billing.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12986e77">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12986e80">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e77 ">Bundling</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e80 ">The $0 Revenue Events Starter Pack SKU includes the DocGenPlus add-on for
              standalone Sales Cloud, Service Cloud, and Field Services offerings. </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e77 ">Consumption metric</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e80 ">Revenue Events</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e77 ">Consumption Rate</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e80 ">Each document generation request consumes one revenue event.</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e77 ">Bundled Revenue Events</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e80 ">
              <ul>
                <li>The starter pack SKU includes 1,000 Revenue Events per month, calculated based
                  on the contract term. For example, for a 12-month term, the pack includes 12,000
                  revenue events. Events are prorated for shorter contract terms. See <a href="https://www.salesforce.com/content/dam/web/en_us/www/documents/pricing/revenue-lifecycle-management-rate-sheet.pdf" target="_blank">Revenue Events Rate Card</a>.</li>

                <li>DocGenPlus Addon provides 10000 DocGen Designer PSLs. </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e77 ">Omnistudio Dependency</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e80 ">Document generation supports data extraction through Context Services and Omni
              Datamappers. Omnistudio licenses are not part of the Revenue Events Starter Pack
              SKU. Customers without Omnistudio license can use Context Services to generate
              documents. </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e77 ">Cloud Scope</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e80 ">
              <p>DocGen functionality through the Revenue Events Starter Pack SKU is supported
                for Sales Cloud, Service Cloud, and Field Services. For these customers, the
                recommended method for document generation is Context Services, which doesn’t
                require any additional licenses.</p>
              <p style="margin-bottom:0;">DocGen is also supported at $0 (unmetered) for
                Revenue Cloud SKUs (RCA, RCB, RCG), Salesforce Contracts, and all Industry Cloud
                SKUs and doesn’t consume Revenue Events in these scenarios.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Metering for DocGen Usage

DocGen usage is metered or unmetered based on the SKU and entitlement configuration in your org. Metering means that document generation activity consumes Revenue Events, while unmetered scenarios don’t consume Revenue Events.

## Metered and Unmetered Conditions

Metering depends on the org’s SKU and entitlement combination. DocGen usage is metered only when the org is provisioned with the Revenue Events Starter Pack without any Revenue Cloud or Industry Cloud SKUs or Salesforce Contracts SKU. In all other scenarios listed, DocGen usage isn’t metered.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12986e189">SKUs provisioned in the Org</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12986e192">DocGen Behavior</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12986e195">Metering Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="SKUs provisioned in the Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e189 ">Revenue Events Starter Pack only (Sales or Services or Field Services Cloud)
              and DocGenPlus add-on is bundled.</td>

            <td data-label="DocGen Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e192 ">DocGen usage is tied to Revenue Events.</td>

            <td data-label="Metering Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e195 ">Metered (Revenue Events)</td>

          </tr>
          <tr class="">
            <td data-label="SKUs provisioned in the Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e189 ">
              <p>Revenue Cloud Advanced (RCA) </p>
              <p>OR</p>
              <p>Revenue Cloud Billing (RCB)
              </p>
              <p>OR </p>
              <p style="margin-bottom:0;">Revenue Cloud Growth (RCG)</p>
            </td>

            <td data-label="DocGen Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e192 ">DocGen usage isn’t tracked for Revenue Events.</td>

            <td data-label="Metering Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e195 ">Unmetered</td>

          </tr>
          <tr class="">
            <td data-label="SKUs provisioned in the Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e189 ">
              <p style="margin-bottom:0;">Industries Cloud SKUs (existing/legacy) - via $0 Document Generation SKU /
                bundled DocGen Designer Add On </p>
            </td>

            <td data-label="DocGen Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e192 ">DocGen is included at $0 for Industry Cloud SKUs.</td>

            <td data-label="Metering Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e195 ">Unmetered</td>

          </tr>
          <tr class="">
            <td data-label="SKUs provisioned in the Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e189 ">
              <p>Revenue Events Starter Pack</p>
              <p>AND </p>
              <p>Revenue Cloud (RCB, RCA, RCG)
              </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Industries Cloud SKUs</p>
            </td>

            <td data-label="DocGen Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e192 ">DocGenPlus add-on is available through Revenue Events Starter Pack. However,
              usage isn’t metered when the org is entitled via Revenue Cloud or Industry
              Cloud.</td>

            <td data-label="Metering Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e195 ">Unmetered</td>

          </tr>
          <tr class="">
            <td data-label="SKUs provisioned in the Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e189 ">Salesforce Contracts SKUs</td>

            <td data-label="DocGen Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e192 ">DocGen is included at $0 for Salesforce Contracts.</td>

            <td data-label="Metering Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e195 ">Unmetered</td>

          </tr>
          <tr class="">
            <td data-label="SKUs provisioned in the Org" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e189 ">No DocGenPlus add-on license present</td>

            <td data-label="DocGen Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e192 ">Any other DocGen combination where DocGenPlus add-on isn’t available.</td>

            <td data-label="Metering Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d12986e195 ">Metering not applicable</td>

          </tr>
        </tbody>
      </table>

## Impact on Existing Customers

- Customers with Revenue Cloud Advanced (RCA), Revenue Cloud Billing (RCB), or Revenue Cloud Growth (RCG): Document generation under these SKUs is provided at $0 and isn’t metered.
- Customers with both DocGenDesigner add-on (Unmetered) and new DocGenPlus add-on (Metered): If you have a SKU that has DocGen Designer add-on, for example as part of Industry Cloud SKUs, and later purchase the Revenue Starter Pack SKU (DocGenPlus add-on) as part of the Revenue Events Starter SKU, document generation isn't metered or charged.
- Customers with Salesforce Contracts or Industry Cloud SKUs who later add SKU that contains DocGenPlus add-on, document generation isn’t metered or charged.