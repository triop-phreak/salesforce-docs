---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 175389df958a8579ce24369ee355ef1d50454b0d60333d6dc95232ddbbec8534
title: Configure Tactic Templates for Uplift
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_configure_promo_tactic_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_configure_promo_tactic_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d52a4f02dcb602679a3fee0b11dd246656bf73b2067df34c2c647e395871e21f
description: Configure the tactic templates that are related to the promotion template, and define the fields required to use Einstein Discovery’s prediction model for predicting uplift.
products:
  - Consumer Goods
release: "264"
---
# Configure Tactic Templates for Uplift

Configure the tactic templates that are related to the promotion template, and define the fields required to use Einstein Discovery’s prediction model for predicting uplift.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119500e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119500e66 ">To create and edit tactic templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119500e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Promotion Templates**.
2. On the Promotion Templates page, select the promotion template for which you want to predict uplift.
3. Under Trade Promotion Optimization, select **TPO Enable Uplift Prediction**.
4. Save your changes.
5. Click **Related**.
6. Go to Tactic Templates and select **New**.
7. On the Promotion Template Tactic Template page, select the tactic template for which you want to predict uplift.
8. In the TPO UP Tactic Type Mapping field, select a tactic identifier to map the tactic to the Einstein Discovery prediction model.
    
    Typically, you assign a tactic type with a higher correlation to volume changes to a lower identifier, such as 1, 2, or 3. Assign a tactic type with a lower correlation to volume changes to a higher identifier, such as 10, 9, or 8. If a tactic type isn’t correlated with volume changes, you can leave this field blank.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note You can map multiple tactic templates to the same prediction model identifier. However, you can encounter errors when predicting uplift if the mapped tactics overlap within a promotion period.
9. Select **TPO UP Provides Discount** to specify that the tactic created from the referenced template provides discount through the TPO Discount field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note You can set up multiple tactic templates for discounts. However, you can encounter an issue when predicting uplift if more than one tactic overlaps in a specific promotion period and if they are discount providers.
10. Save your changes.