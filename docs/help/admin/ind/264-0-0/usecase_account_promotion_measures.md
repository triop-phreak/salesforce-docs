---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d9e9cf3432a027c002870e7c3cefb4bbb88fb557112fc1623c04120099afaad
title: "Use Case: View Account and Promotion Measures"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/usecase_account_promotion_measures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.usecase_account_promotion_measures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9a120ed61692c2467d777e9fcde58082fafa440575f94f5cf9ed0b9c650e47f
description: When you request to see measures, the TPM agent checks if you have read access for the relevant accounts and at least one product category.
products:
  - Consumer Goods
release: "264"
---
# Use Case: View Account and Promotion Measures

When you request to see measures, the TPM agent checks if you have read access for the relevant accounts and at least one product category.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on licenses</p>
          </td>

        </tr>
      </tbody>
    </table>

Measures are retrieved using real-time reports. So, configure real-time report dimensions.

- Account-level measures are fetched from real-time reports configured with the Agentforce Account Measures Metadata usage type.
- Promotion-level measures are fetched from real-time reports configured with the Agentforce Promotion Measures Metadata usage type.

## Limits & Considerations

- Data is retrieved only for the sales organization currently assigned to the user requesting the data.
- Account-level measures are retrieved only for the measures defined on the real-time report with usage: Agentforce Account Measures Metadata.
- Promotion level measures are retrieved only the measures defined on the real-time report with usage: Agentforce Promotion Measures Metadata.
- To see account related measures, you must have enabled and used customer business plans.
- Business years with standard months where one standard month overlaps two business years aren't supported.
- Measures are retrieved only for some product levels. The allowed levels are:
    - Total level
    - The top-most level, usually Category, defined in the RTR Configuration for Product Dimension for the sales organization.
    - The lowest level, Product, defined in the RTR Configuration for Product Dimension for the sales organization.

## Account Measures

If key account managers use customer business plans, the TPM agent can retrieve and use account-level measures to provide information to them. KAMs can use filters to retrieve specific measures. The available filters are:

- Business year: By default, the current year is the selected business year.
- Specific products or product groups: By default, the agent displays measures for the total level.
- Measures to display: The available measures depends on the measures defined in the RTR Report Configuration with usage Agentforce Account Measures Metadata. KAMs can request a limited number of measures per request.

Here are a few questions a KAM can ask the agent, and the agent’s sample responses.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

Utterance:

What are the volume measures for account NTO Atlanta for business year 2025 for the category Healthy Snacks?

Response:

Here are the volume measures for the account NTO Atlanta for the business year 2025 in the category Healthy Snacks:

- Planned Incremental Volume: 2,276,631 units
- Planned Total Volume: 6,201,497 units
- Latest Estimate (LE) Volume: 6,347,623 units
- Actual Total Volume: 1,297,061 units

For more details, you can view the NTO Atlanta Account.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

Utterance:

Show me the planned vs actual measure comparison for account NTO Atlanta for business year 2024 for the category healthy snacks.

Response:

Here is the planned vs actual measure comparison for the account NTO Atlanta for the business year 2024 for the category Healthy Snacks:

Planned Measures

- Planned Incremental Volume: 2,900,445 units
- Planned Total Volume: 6,469,660 units
- Planned Gross Revenue: $98,783,378.43
- Planned Non Promo Spend: $16,727,251.42
- Planned Total Promo Spend: $11,472,427.78
- Planned Net Revenue: $70,583,699.23
- Planned Gross Profit: $36,019,787.93
- Planned Profit Margin: 36.46%
- Planned ROI: 392.7%

Actual Measures

- Actual Total Volume: 4,718,768 units
- Actual Gross Revenue: $73,404,108.87
- Actual Non Promo Spend: $13,269,751.79
- Actual Total Promo Spend: $7,301,676.88
- Actual Net Revenue: $52,832,680.2
- Actual Gross Profit: $26,198,287.79
- Actual Profit Margin: 35.69%
- Actual ROI: 269.43%

For more details, you can view the NTO Atlanta Account.

If you need further insights or have any other questions, feel free to ask!

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

Utterance:

Compare planned vs latest estimate ROI for my managed accounts.

Response:

Here is the comparison of Planned vs Latest Estimate (LE) ROI for your managed accounts for the business year 2025:

BigMart South-East

- Planned ROI: 30.36%
- LE ROI: Data not available

NTO Atlanta

- Planned ROI: 923.92%
- LE ROI: 190.42%

NTO Detroit

- Planned ROI: Data not available
- LE ROI: Data not available

If you need further insights or have any other questions, feel free to ask!

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

Utterance:

Can you show planned ROI for each month for account NTO Atlanta for business year 2024?

Response:

Here is the Planned ROI for each month for the account NTO Atlanta for the business year 2024:

- January 2024: 317.06%
- February 2024: 530.26%
- March 2024: 291.18%
- April 2024: 263.62%
- May 2024: 453.98%
- June 2024: 609.61%
- July 2024: 307.84%
- August 2024: 504.62%
- September 2024: 554.59%
- October 2024: 298.5%
- November 2024: 586.69%
- December 2024: 444.1%
- The total Planned ROI for the year 2024 is 392.7%.

If you need further insights or have any other questions, feel free to ask!

## Promotion Measures for an Account

The TPM agent can retrieve, display, and analyze promotion measures for an account to provide insights.

KAMs can filter the measures retrieved by the agent using attributes:

- Timeframe: By default, the timeframe is for the current business year.
- Specific products or product groups: By default, the agent display measures for the total level.
- Measures to display: The available measures depends on the measures defined in the RTR Report Configuration with usage Agentforce Promotion Measures Metadata. KAMs can request a limited number of measures per request.
- Promotion templates: By default, all promotion templates are considered.
- Promotion phases: By default, all promotion phases are considered.
- Promotion timeframe: Promotion records are filtered according to the provided timeframe. Allowed values are: starting, overlapping, or including.

Here are few example questions that a KAM can ask the agent, and it’s sample responses.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

Utterance:

Show the planned total volume for promotions for account NTO Atlanta for business year 2024 for flavor Gobar Crispy.

Response:

Here are the planned total volumes for promotions for the flavor GoBar Crispy for the account NTO Atlanta for the business year 2024:

GoBar Crispy

- January Push: 32,607 units
- February Push: 24,091 units
- March Push: 25,782 units
- May Push: 30,292 units
- April Push: 14,687 units
- Minimarket Promo: 59,245 units
- NPI Promotion: 3,410 units
- Feb Display Promotion: 34,747 units
- April Display Promotion: 34,547 units
- July Display Promotion: 34,640 units
- Nov Display Promotion: 34,951 units
- Minimarket Promo: 59,637 units
- Sept Display Promotion: 34,599 units
- Supermarket Promo: 15,899 units
- Hypermarket Promo: 6,923 units
- Hypermarket Promo: 6,927 units
- Supermarket Promo: 15,769 units
- Hypermarket Promo: 6,960 units
- Minimarket Promo: 60,283 units
- NPI Promotion: 3,315 units
- Minimarket Promo: 59,415 units
- Supermarket Promo: 15,892 units
- Hypermarket Promo: 6,921 units
- Non Promo Agreement: 0 units

If you need further insights or have any other questions, feel free to ask!

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

Utterance:

What are the top 5 promotions by planned ROI for account NTO Atlanta for business year 2024 for the category Healthy Snacks?

Response:

Here are the top 5 promotions by Planned ROI (%) for the account NTO Atlanta for the business year 2024 for the category Healthy Snacks:

- Minimarket Promo: 691.89%
- Minimarket Promo: 688.08%
- Minimarket Promo: 682.78%
- Minimarket Promo: 672.05%
- Hypermarket Promo: 653.5%

If you need further insights or have any other questions, feel free to ask!

## Promotions Measures

The TPM agent can retrieve and display measures for specific promotions. The agent can process these measures and provide insights on this data.

To display these measures, KAMs must request the agent to provide measures for a promotion by name or context.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

Utterance:

Show all measures of all the categories for promotion Hypermarket Promo.

Response:

Here are all the measures for all the categories under the promotion Hypermarket Promo:

Category: Healthy Snacks

- Planned Baseline: 6,524 units
- Planned Incremental Volume: 28,476 units
- Planned Total Volume: 35,000 units
- Planned Gross Revenue: $562,251.59
- Planned Non-Promo Spend: $140,000
- Planned Promo Spend: $70,000
- Planned Net Revenue: $352,251.59
- Planned Gross Profit: $178,396.2
- Planned Profit Margin (%): 31.73%
- Planned ROI (%): 653.5%
- Actual Total Volume: 113,068 units
- Actual Gross Revenue: $1,811,691.9
- Actual Non-Promo Spend: $0
- Actual Promo Spend: $226,136
- Actual Net Revenue: $1,585,555.9
- Actual Gross Profit: $1,013,696.28
- Actual Profit Margin (%): 55.95%
- Actual ROI (%): 754.81%
- LE Total Volume: 113,068 units
- LE Gross Revenue: $1,811,691.9
- LE Non-Promo Spend: $0
- LE Promo Spend: $226,136
- LE Net Revenue: $1,585,555.9
- LE Gross Profit: $1,013,696.28
- LE Profit Margin (%): 55.95%
- LE ROI (%): 754.81%

If you need further insights or have any other questions, feel free to ask!