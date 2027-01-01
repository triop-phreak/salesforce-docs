---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1351d4e583d810893844fcb8f4bca2b0af0f62945b7f57700082c6c307ef18c
title: Volume Planning Card Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_concept_configure_volume_planning_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_configure_volume_planning_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71d7e135432966ec661e458051fcf762a98131485a0e70c32d7d6e0cf4423538
description: Understand the workflow involved in configuring the Volume Planning card (VPC).
products:
  - Consumer Goods
release: "264"
---
# Volume Planning Card Configuration

Understand the workflow involved in configuring the Volume Planning card (VPC).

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

Configuring the Volume Planning card involves these steps:

1. Business admin creates KPI definitions for each KPI that appears in the VPC. The Editable KPIs, whose values are dependent on each other, are grouped to form a compound KPI.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note
    
    You can create a KPI with the object scope that is tactic-independent, and configure the KPI to appear in the Volume Planning card.
    
     
    | KPI Name | Description |
    | --- | --- |
    | Base Volume or Baseline | Represents the sales volume without any promotion. This value is sourced from account plan and can’t be edited in the VPC. So, this KPI is configured as a KPI of the Read record type. |
    | Incremental Volume | Represents the increase in volume due to a planned promotion. |
    | Total Volume | The sum of base volume and incremental volume. You can edit this KPI. |
    | Uplift % | (Incremental volume / base volume) X 100. You can edit this KPI. |
    
    For KPIs that represent a percentage, set Percentage as the value type. The values of these KPIs appear in the Volume Planning card along with the % symbol.
2. Business admin adds the KPIs to a KPI set, and specifies a subset as VPC.
3. Business admin creates a promotion template or configures an existing template. Business admin can do these configurations:
    
    - Enable product management at the promotion level by selecting Promotion for Product Definition Level.
    - Enable the VPC for a promotion type by selecting the Display VPC check box.
    - Associate the KPI set to the promotion template by using the Calculation Configuration field.
    
    The Displayed Product Level field determines the levels at which products appear in the VPC. For example, if Displayed Product Level is set to the Category and Brand levels, the VPC shows two levels: Brand as it’s the lowest in the Displayed Product Level field and Product, which appears in the VPC.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note If no product levels are selected in Displayed Product Level, the system shows the product levels configured in Available Product Level of the Promotion Template along with the product level. However, if no product levels are selected in both Displayed Product Level and Available Product Level, the system shows the product level that is configured in the Promotion Aggregation Level setting of the sales org along with the product level.
4. Key account manager creates a promotion by using the configured promotion template.
5. Key account manager adds products to the promotion. If products aren’t added to a promotion, the VPC doesn’t display any data.