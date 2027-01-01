---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e07ffb7b72e9ac3308e8f37fe11062fc9b41222231bc36ba40f697e7195aa50
title: Tune the C360 Semantic Model for AI Readiness
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_c360sdm_tune.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_c360sdm_tune.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ceb8fd1af514c544f00c71b8875484489c8e515efb83d1662275033789a55a69
description: Before rolling out Tableau Next assets to your team, first calibrate Tableau Agent responses with verified questions and business preferences.
products:
  - Data 360
release: "264"
---
# Tune the C360 Semantic Model for AI Readiness

Before rolling out Tableau Next assets to your team, first calibrate Tableau Agent responses with verified questions and business preferences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

View the agent’s answers to commonly asked analytics questions to verify its accuracy. With your input, the agent can respond consistently and accurately to semantically similar questions.

1. In Tableau Next, in the left pane, click **Q&A Calibration**.
2. In the Semantic Model menu, select the **C360 Semantic Model**.
3. The Q&A Calibration window has pre-populated questions for you to test against your data. All of the questions are initially classified as **Needs Validation** until you test them and change the classification.
4. Correct inaccurate answers, remove irrelevant questions, and add your own questions.
5. Some questions aren’t needed because they refer to objects in the C360 Semantic Model that your org doesn’t use. For questions you don’t want, open the menu in that row and select **Delete**.
6. (Optional) The C360 Semantic Model business preferences define sales, service, and marketing terms to provide additional context for the agent. Business preferences help Tableau Agent to correctly assess business terms used in the standard Salesforce objects included in the C360 Semantic Model. To view the included business preferences, open the C360 Semantic Model, and from the AI Optimization menu select **Manage Business Preferences**. To add your own preferences, you need to extend the model.

#### See Also

- [_Salesforce Help_: Use Q and A Calibration to Improve Accuracy in Tableau Agent](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_qa_calibration.htm&language=en_US)
- [_Salesforce Help_: Business Preferences for Analytics Agent](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_biz_preferences.htm&language=en_US)