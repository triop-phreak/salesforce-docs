---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce92a39cf89d632cf3f648b350060022ba3cafa8dd7c7fc1f3443e974d7c3784
title: Predictive Model Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_predictive_model_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_model_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b6a80ca88a9a68052250495406c84bc41809aad569e9577d9455971d194a041
description: Build predictive models quickly by using preconfigured templates in Model Builder. Templates provide a starting point, including model details, variables, and recommended algorithms that you configure before model training.
products:
  - Data 360
release: "264"
---
# Predictive Model Templates

Build predictive models quickly by using preconfigured templates in Model Builder. Templates provide a starting point, including model details, variables, and recommended algorithms that you configure before model training.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

## Before You Begin

Before you configure a template, complete these setup steps.

- Obtain the license for the products that include the predictive template. For example, the Collections Risk Score template is visible only with a Financial Services Cloud license.
- In Feature Manager, turn on the settings for the template that you want to use.

## Template Capabilities

Use templates configured for specific business scenarios to reduce setup time and analyze the features that matter most to your business.

- **Specific use cases:** Templates are available only for specific use cases.
- **Flexible customization:** Customize any step of the template during the setup flow to align with your organization's goals.
- **Algorithmic optimization:** Templates automatically recommend the optimal algorithm for your use case, eliminating the need for complex mathematical adjustments.
- **Unified review:** The summary page displays all your configured settings before you start model training.

## Available Templates

Model Builder provides these preconfigured templates.

- **Collections Risk Score:** Predicts customer payment risk. This template is visible only with a Financial Services Cloud license.
- **Propensity to Buy** (Beta): Predicts which customers are most likely to purchase a product within a specified time frame.
- **Fundraising** (Pilot): Predicts donor behaviors and fundraising outcomes based on historical engagement.

- **[Propensity to Buy Template (Beta)](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_model_template_propensity_to_buy.htm&release=264.0.0&type=5)**  
    The Propensity to Buy template establishes a starting point for predicting which customer will buy a product or product category within a particular time frame. The template preconfigures model details, prediction inputs, and selects an algorithm. To align the model with your data, customize default variables and set a prediction window—the number of days used to calculate the purchase likelihood. After model training, Model Builder generates purchase likelihood scores on your records so you can identify high-value customer segments and drive targeted marketing campaigns.