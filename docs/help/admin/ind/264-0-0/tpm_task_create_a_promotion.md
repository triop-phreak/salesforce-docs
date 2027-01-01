---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f6677c861bf89ee4f929b97eb07d616d673c9a4ce4f6cfc2b841a685fe63a8b
title: Create a Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_create_a_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_a_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38e660d7b474d655a7cca8972ff5da0feee5f3a463850a0618c9c20111565e73
description: Create a promotion from an active promotion template, or from the Trade Calendar, and add tactics to populate its promoted products and pricing details.
products:
  - Consumer Goods
release: "264"
---
# Create a Promotion

Create a promotion from an active promotion template, or from the Trade Calendar, and add tactics to populate its promoted products and pricing details.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32580e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32580e66 ">To create a promotion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32580e66 ">CGCloud KAM</td>

          </tr>
        </tbody>
      </table>

Based on the tactics you assign to a promotion, the system assigns the promoted products and other details, such as product description, product quantity, and promoted price, related to the tactic to the promotion.

You can also create a promotion from the Trade Calendar view.

1. From the App Launcher, find and select **Advanced Promotions**.
2. On the Advanced Promotions page, click **New TPM Promotion**.
3. Select a promotion template.
    
    Promotion templates appear according to their sort value in ascending order. Templates with an empty sort value appear first on the list. If two or more templates have the same or empty sort value, the system sorts the templates alphabetically based on the Description field.
4. If the timeframe determination policy is selected as Manual in the promotion template, select the start and end dates for the promotion.
5. If the anchor type is selected as Customer in the promotion template, select a customer.
6. Enter a slogan.
7. Select a KPI and its value.
    
    You can add multiple KPIs for a promotion.
8. Select a tactic template and its compensation model.
    
    You can add multiple tactics for a promotion.
9. Save your changes.
    
    On the promotion page, click a tactic card to see the details of the tactic.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note If you defined a field dependency for the Claim Methods field for the Tactics object, then the other tactic fields are populated based on the defined dependency. For example, if the Payment Terms field is dependent on the Claim Methods field, then based on the selected claim method, the first picklist value for payment terms appears by default.

#### See Also

- [Create a Promotion Template](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_a_promotion_template.htm&release=264.0.0&type=5 "Create one promotion template and reuse the template with multiple promotions.")