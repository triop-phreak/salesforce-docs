---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08321e86da4d717423332f78820c21b26f95d6c22972fa5f61485f2270e8fb06
title: High Frequency Values Alert
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_ec_quality_alert_high_frequency_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_ec_quality_alert_high_frequency_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eebb0c3a114ad533abbb5b247d713299f05926c67471edf35e043d689b608492
description: High frequency values indicate that most values in a variable are in the same category. It indicates that the variable provides little predictive value and can limit its contribution to the model.
products:
  - Data 360
release: "264"
---
# High Frequency Values Alert

High frequency values indicate that most values in a variable are in the same category. It indicates that the variable provides little predictive value and can limit its contribution to the model.

## Actions to Consider

Update the variable with a more even distribution of data values. Alternatively, consider removing the variable from the model.

## Detection Methodology

Model Builder displays an alert for a variable when a single value in the dataset occurs at least 90% of the time (relative frequency of 0.9 or higher).

## Example

An e-commerce retailer wants to predict its customers' propensity to buy a brand across different regions. To achieve this, the retailer builds a regression model with these input variables.

- product ID
- customer ID
- sales channel
- frequency of purchase
- region

After model training, an alert displays because the data indicates that 95% of customers who are likely to purchase the brand are in the USA, and only 5% are in Canada. The model assumes that the USA is the best region for the brand's customers. However, because the "region" variable has low variability, this variable isn't meaningful for predictions. To resolve the issue, here are some actions to consider.

- Use one value and remove the less dominant one. For example, consider customer data for the USA and not Canada. Or, else remove the "region" variable from the dataset.
- Retrain the model with an updated dataset that has a better representation of data values for other regions in addition to the USA.