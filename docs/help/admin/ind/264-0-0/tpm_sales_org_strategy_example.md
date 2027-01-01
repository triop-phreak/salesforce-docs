---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d994dd72e2cf50de1b7731388740ad585a4e28358a3c86116a457544929cc9c
title: Example of a Multi-Market Setup in a Single Salesforce Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_sales_org_strategy_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_sales_org_strategy_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eca18d0c21fade9849ca1db6993ec4b59a8007d2bfc059332974af1aabb07e1f
description: See how Northern Trail Outfitters uses sales organizations and promotion templates, instead of separate Salesforce orgs, to manage its U.S. and Canada markets.
products:
  - Consumer Goods
release: "264"
---
# Example of a Multi-Market Setup in a Single Salesforce Org

See how Northern Trail Outfitters uses sales organizations and promotion templates, instead of separate Salesforce orgs, to manage its U.S. and Canada markets.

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

Let's look at an example of a multi-market setup in a single salesforce Org with the example of Northern Trail Outfitters. They use one Salesforce org and use sales organizations and business templates within the CG Cloud environment instead of creating separate Salesforce orgs for the U.S. and Canada.

Dedicated sales organizations for the U.S. and Canada address market-specific needs, strategies, and compliance requirements.

## Promotion Templates

Each promotion template contains metadata defining the rules, workflows, and configurations specific to that type of promotion. A separate promotion template for Canada makes sure that promotional processes are consistent and region-specific, without overwhelming users with irrelevant options.

Promotion templates for the U.S.: The U.S. sales org uses these specific promotion templates.

- Long-term discounts: Designed to support loyalty-building over an extended period.
- Short-term discounts: Temporary price cuts for special events.
- Buy-one-get-one-free offers: Popular deals to increase unit sales.
- Seasonal promotions: Specific promotions tied to holidays or other major seasonal events.
- Flash sales: Limited-time offers aimed at creating urgency and driving quick sales.

Promotion templates for Canada: The Canadian sales org is limited to these specific promotion templates that are aligned with regional strategies.

- Long-term discounts
- Short-term discounts
- Regional-exclusive promotions: Unique offers tailored specifically to Canadian market preferences, such as promoting local brands.

## Advantages of Separate Sales Organizations

When a user assigned to the U.S. sales org logs in, they can access all the five types of promotions configured for the U.S. Conversely, a user assigned to the Canadian sales org sees only the three promotion types relevant to Canada.

Here are some advantages of using separate sales organizations:

- Ease of management:
    - Any changes to promotional strategies—such as adding a new promotion type in the U.S.—are implemented by creating business templates associated with the U.S. sales org.
    - For example, if Northern Trail Outfitters wants to introduce a new eco-friendly campaign in Canada, a new promotion template can be added to the Canadian sales org without affecting the U.S. sales org.
- User access control: Different users are assigned roles within specific sales organizations.
- Key Performance Indicators (KPI) analysis: KPIs are sales organization-independent. This means that Northern Trail Outfitters’ central management can view a unified report comparing performance between the U.S. and Canada, providing a holistic overview of promotion effectiveness.
- Cost and complexity savings: This setup avoids the need for multiple Salesforce orgs, reduces administrative overhead and costs, and still allows tailored strategies per market.