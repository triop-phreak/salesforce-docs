---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05a9707dd6fecd3a5f40f6c19ab35491b90a0ddc76f5948a80f1092cc1b7f675
title: Apply Security Predicate to Your Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_apply_security_predicate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_apply_security_predicate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c20d0dabe711b49f1325abf822d7699324195adc730abf66ab4628665f6c6e72
description: Apply security predicates to the relevant datasets by using Product Manager entity to restrict the users' access only to the products and customers assigned to them.
products:
  - Consumer Goods
release: "264"
---
# Apply Security Predicate to Your Datasets

Apply security predicates to the relevant datasets by using Product Manager entity to restrict the users' access only to the products and customers assigned to them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions that have TPM Revenue Prediction and Trade Promotion Management enabled</td></tr></tbody></table>

1. From CRM Analytics Studio, open the app you have created using the Forecasted Baseline Sales template.
2. Look for the dataset you want to apply the predicate to, and click ![Down Arrow Key](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/down_arrow.png).
3. Select **Edit**.
4. In the Security Predicate section, click ![Edit Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/edit_icon.png).
5. In the text box, enter either of these strings:
    
    For Promotional and Non-Promotional, Promotional Example, and Non-Promotional Example datasets, enter
    
    ```html
    'User.UserId' == "$User.Id"
    ```
    
    For Forecasted Baseline Sales Units and Required Forecasted Sales Units datasets, enter
    
    ```html
    'UserId' == "$User.Id"
    ```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note To see the updated dataset, refresh the page.

#### See Also

- [Add Row-Level Security with a Security Predicate](https://help.salesforce.com/s/articleView?id=analytics.bi_security_datasets_predicate_considerations.htm&type=5&language=en_US)