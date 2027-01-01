---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d86ad8ff1ee4162a8667a3b794951df85d90581295a6ff1885a09b328289f21
title: Spend Planning Card Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_concept_configure_spend_planning_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_configure_spend_planning_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b973fd45976415b70555648d9f720142447c2310d94c7ee24a5df8796f11646c
description: Understand the workflow involved in configuring the Spend Planning card (SPC).
products:
  - Consumer Goods
release: "264"
---
# Spend Planning Card Configuration

Understand the workflow involved in configuring the Spend Planning card (SPC).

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

Configuring the Spend Planning card involves these steps:

1. Business admin creates KPI definitions for each KPI that you want to appear in the SPC. The editable KPIs whose values are dependent on each other are grouped to form a compound KPI.
    
    Here’s a list of KPIs that appear in the SPC.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note
    
    This isn’t an exhaustive list. You can create any KPI and configure it to appear in the SPC.
    
    | KPI Name | Description |
    | --- | --- |
    | Product Price | Standard price at which a product is sold to the retailer. This information is used by a planner. |
    | Planned Total Volume | Represents the planned volume for a promotion. This information is maintained in the Volume Planning card. |
    | Fixed Cost | Entered by a planner if a tactic uses a lump sum compensation model. Based on the configuration (equal, metric, or copy), the system distributes the lump sum cost and calculates the Planned Fixed Spend. |
    | Variable Cost | Entered by a planner if a tactic uses a rate per case or percentage per case compensation. The system copies the value and calculates the Planned Variable Spend. |
    | Planned Fixed Spend | The total cost of the tactics that use the lump sum compensation model. |
    | Planned Variable Spend | The total cost of a tactic that uses a rate per case or percentage per case compensation model. This value is calculated by multiplying the rate with the planned total volume. |
2. Business admin adds the KPIs to a KPI set and specifies the subset as SPC.
3. Business admin creates a promotion template or configures an existing template. Business admin can do these configurations:
    
    - Enable product management at the promotion level by setting Promotion for Product Definition Level.
    - Enable the SPC for the promotion tactics by selecting the Display SPC check box.
    - Associate the KPI set created with the promotion template by using the Calculation Configuration field.
    
    The Displayed Product Level field determines the levels at which products are shown in the SPC. For example, if the Displayed Product Level field is set to Category and Brand levels, the SPC shows two levels: Brand as it is the lowest in the Displayed Product Level field and Product, which is additionally displayed in the SPC.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note If no product levels are selected in Displayed Product Level, the system shows the product levels configured in Available Product Level of the Promotion Template along with the product level. However, if no product levels are selected in both Displayed Product Level and Available Product Level, the system shows the product level that is configured in the Promotion Aggregation Level setting of the sales org along with the product level.
4. Business admin creates a tactic template with the Display KPI Subset option set to the subset to be used.
5. Key account manager creates a promotion with the configured promotion template.
6. Key account manager adds a tactic to the promotion with the configured tactic template.
7. Key account manager adds products to the promotion. If products aren’t added to the promotion, the SPC doesn’t show any data.