---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65886c39a6b795c005f22398a85c65537159c3d67e8e141af3e72106e7cff271
title: Predict Uplift in a Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_predict_uplift.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_predict_uplift.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c43a926034f5db101a3c955fe41378c1910965a9c1190fe806fc71e2babde88d
description: Improve the effectiveness of trade promotion strategies by predicting the sales uplift volume for each promotion.
products:
  - Consumer Goods
release: "264"
---
# Predict Uplift in a Promotion

Improve the effectiveness of trade promotion strategies by predicting the sales uplift volume for each promotion.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93919e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93919e66 ">To generate uplift predictions for trade promotions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93919e66 ">Use TPM Revenue Prediction</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Advanced Promotions**.
2. Select the promotion that you want to predict uplift for, and click **Edit**.
3. Modify the promotion’s data if needed, and click **Generate Uplift Prediction**.
    
    See the new values in the Uplift Prediction KPIs that you created.
4. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note If you don’t save the promotion, the predicted values aren’t retained.