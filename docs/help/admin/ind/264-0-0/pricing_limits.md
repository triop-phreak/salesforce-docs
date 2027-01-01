---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1508a7006b2d8179b09073296da5f90edd6cf89a65f3896f360ac54d776d92a
title: Salesforce Pricing Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea75501db587b0a819d8cbd47a8ff949923bf8fc6b4bedf08df41588763efb06
description: Review the default limits for Salesforce Pricing’s components and their usage. To modify the set default values, ask your Salesforce administrator to raise a support ticket.
products:
  - Revenue Cloud
release: "264"
---
# Salesforce Pricing Limits

Review the default limits for Salesforce Pricing’s components and their usage. To modify the set default values, ask your Salesforce administrator to raise a support ticket.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

## Discovery Procedures

   
| Value | Default | Minimum | Maximum |
| --- | --- | --- | --- |
| The number of discovery procedures in an org | 2000 | 1 | 10000 |
| The duration that a discovery procedure can remain active | 10 seconds | 1 second | 60 seconds |

## Pricing Procedures

   
| Value | Default | Minimum | Maximum |
| --- | --- | --- | --- |
| The number of pricing procedures in an org | 2000 | 1 | 10000 |
| The duration that a pricing procedure can remain active | 1 minute | 1 second | 2 minutes |

## Pricing Elements

   
| Value | Default | Minimum | Maximum |
| --- | --- | --- | --- |
| The number of pricing elements in a discovery procedure | 50 | 2 | 100 |
| The number of pricing elements in a pricing procedure | 200 | 2 | 200 |
| The duration that a pricing element can remain active | 60 seconds | 4 milliseconds | 80 seconds |
| The number of mappings the Map Line Item element can have | 70 | \- | 100 |
| The number of context tag mappings the Assignment element can have | 20 | \- | 50 |

## Price Impacting Attributes

   
| Value | Default | Minimum | Maximum |
| --- | --- | --- | --- |
| The number of price impacting attributes that can be associated with a product in an org | 25 | 1 | 50 |

## Contributing Products or Assets

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86576e401">Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86576e404">Default</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86576e407">Minimum</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86576e410">Maximum </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d86576e401 ">The number of products that can be associated with a contributing product in an
              org</td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d86576e404 ">40</td>

            <td data-label="Minimum" class="slds-cell-wrap" style="vertical-align:top;" headers="d86576e407 ">1</td>

            <td data-label="Maximum" class="slds-cell-wrap" style="vertical-align:top;" headers="d86576e410 ">
              <p>50</p>
              <p style="margin-bottom:0;">This limit is the total number of contributors for a derived
                product. Both Transactional and Non Transactional</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d86576e401 ">The number of assets that can be associated with a contributing asset in an
              org</td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d86576e404 ">-</td>

            <td data-label="Minimum" class="slds-cell-wrap" style="vertical-align:top;" headers="d86576e407 ">-</td>

            <td data-label="Maximum" class="slds-cell-wrap" style="vertical-align:top;" headers="d86576e410 ">50</td>

          </tr>


        </tbody>
      </table>

## Other Limitations

- Pricing procedures don't support the children of sibling nodes for any context definition. For example, in the Sales Transaction context, children or descendants of a sibling node, Sales Transaction Item aren’t supported.
- Pricing element functionality is restricted to context tags at the Transaction Item and Transaction Header levels. Descendant and sibling node attributes are unsupported.
- For values of the Number data type that are 10,000,000 or greater, the Connect REST API returns standard decimal notation instead of scientific notation. For example, the API returns 10000000 instead of 1.0E7. Additionally, standard decimal values do not include a trailing .0. For example, the API returns 10000000 instead of 10000000.0.
- The Invocable Headless API returns values smaller than 0.000001 in scientific notation, while other Connect REST API endpoints return them in standard decimal notation
- For stored values with trailing zeros, the API always returns the value at its full stored precision. For example, as 10.000 instead of trimming the zeros to 10.0.