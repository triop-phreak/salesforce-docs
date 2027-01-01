---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d858246f4a8f304c2c70a9e76dc7e109264b7afd7e8e3a571a7b3ad160bde8b
title: Add Einstein Predictions to a Loyalty Member Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/analytics_loyalty_ed_add_predictions_member_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.analytics_loyalty_ed_add_predictions_member_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96e2d899d836f8cb868691160ce5ac9f77dbf40313338a0a5a3a1e03c85d708b
description: To display predictions on the likelihood of member inactivity on a member page, add the Einstein Predictions component on the Loyalty Program record page and configure the component visibility settings.
products:
  - Loyalty Management
release: "264"
---
# Add Einstein Predictions to a Loyalty Member Page

To display predictions on the likelihood of member inactivity on a member page, add the Einstein Predictions component on the Loyalty Program record page and configure the component visibility settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions that have Loyalty Management enabled.</td></tr></tbody></table>

1. Open the loyalty member record page to which you want to add the predictions.
2. Drop the Einstein Predictions component where you want it on the page.
3. Use the Prediction lookup to find and select **Likelihood of a Member Being Inactive**.
4. Select **Set Component Visibility**, and then select the **Advanced** filter type.
5. Define the filter criteria for the field **Program Name**.
    1. Under Field, click **Select**.
    2. Click ![dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/dropdown_icon.png), and then select **Record**.
    3. Click ![dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/dropdown_icon.png), and then select **Loyalty Program**.
    4. Click ![dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/dropdown_icon.png), and then select **Program Name**.
    5. Click **Done**
6. Select Equal as the operator.
7. In the Value field, enter the program name.
8. Click **Done**