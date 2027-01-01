---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8a7aad9e32cd970e020bb1d178c720b9fe49e9c4b03d7e4a738fa3fd4346aee
title: Assign a Child Promotion Template to a Promotion Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_child_promotion_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_child_promotion_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab9d4749002998a0aa1b21936eb167000b035c5baf5b8d1ced76da6cc666e6a7
description: Assign a child promotion template to a parent template to enable copying, deriving, or pushing promotions, including pushing promotions to lower planning levels.
products:
  - Consumer Goods
release: "264"
---
# Assign a Child Promotion Template to a Promotion Template

Assign a child promotion template to a parent template to enable copying, deriving, or pushing promotions, including pushing promotions to lower planning levels.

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

The Child Promotion Templates related list shows the list of promotion templates that are assigned to a promotion template.

Use child templates to derive promotions out of any promotion that's created using the parent promotion template. You can also use child templates to push promotions from higher levels of the trade org hierarchy to lower planning levels.

1. From the App Launcher, find and select **Promotion Templates**.
2. On the Promotion Templates page, select the promotion template to which you want to add a child promotion template.
3. Click **Related**.
4. Go to **Child Promotion Templates** | **New**.
5. On the Promotion Template Hierarchy page, select a child promotion template.
    
    To create a template hierarchy for the copy process, add the same promotion template as the child. For the push and derive process, add a child template by configuring the attributes that are mentioned in this table.
    
    | Attribute of Child Promotion Template | Push | Derive |
    | --- | --- | --- |
    | Sales Org | Same as source promotion template | Same as parent promotion template |
    | Product Definition Policy | Same as source promotion template | Same as parent promotion template |
    | BOM Handling | Same as source promotion template | Same as parent promotion template |
    | Product Definition Level | Same as source promotion template | Same as parent promotion template |
    | UI Type | Smart UI | Same as parent promotion template |
    | Promotion Type | Promotion | Same as parent promotion template |
    | Anchor Type | Customer | Customer |
    | Active | Yes | Yes |
    | Pushable | No | No |
    | Derivable | Yes/No | Yes/No |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note You can add only one non-pushable child promotion template to the pushable parent promotion template. However, you can add multiple copyable or derivable child promotion templates to the parent promotion template.
6. In the Copied Components field, select one or more components from these options:
    
    - Products
    - Tactics
    - Notes
    - Manual
    - TCCD
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note
    
    - When you derive, copy, or push a promotion, the system copies the selected components from the parent or source promotion to the child or target promotions. TCCDs are copied to the child promotion only if you selected Products and Tactics also.
    - The notes copied component field has been deprecated and is planned for removal in future product releases.
7. In the Usage field, select the process for which this record is used. This field is used to determine the child or target promotion templates for the parent or source promotion template. For example, if you select the Usage as Derive, the child promotion templates that are mapped to this promotion template appear in the promotion template dropdown list in the derive process. The options are:
    
    - Copy
    - Derive
    - Push
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note If you select the usage as Push and the Push Process Flow of the parent promotion template as Distribute and Calculate, ensure that the selected Available Product Levels in the promotion template of the parent promotion and the child promotion are the same.
8. In the Child Promo Relevant KPI Definition 1/2/3 fields, select the KPI definitions that represent the manual entries whose values are transferred from the parent promotion to the child promotions during the push process.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note
    
    - If the parent promotion template is Pushable and Push Process Flow is selected as Distribute And Calculate, ensure that users assign at least one Child Promo Relevant KPI Definition.
    - Ensure that the KPIs selected in these fields are a part of the KPI set that's added in the Calculation Configuration of the parent promotion template and the Distribution Type (Customer Hierarchy) isn't selected as None.
    - Ensure that the KPIs selected in these fields are unique. However, you can define them in any order. The only requirement is that you define in these fields all the KPIs (that represent the manual entries) that you want to push to the child promotions.
9. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note After you assign a child promotion template to a pushable or derivable promotion template, you can’t edit the BOM handling field of the parent and child promotion templates.