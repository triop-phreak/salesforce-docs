---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bf0488cbb7b131181ece78850cf37cb23083f0d9128ca2f993627802433e159
title: High-Value Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_high_value_customers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_high_value_customers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 416969b694bddf71cd63575afbc938ebfce569e878c415900aa3566717ec41c9
description: Use High-Value Customers Data Processing Engine Template to get a list of accounts with a total premium that's more than $100,000 a year.
products:
  - Insurance
release: "264"
---
# High-Value Customers

Use High-Value Customers Data Processing Engine Template to get a list of accounts with a total premium that's more than $100,000 a year.

The High-Value Customers Data Processing Engine template includes these key nodes:

  
| Node Name | Node Type | Description |
| --- | --- | --- |
| Insurance Policies | Data Source | The data source for insurance policies. |
| Claims | Data Source | The data source for claims. |
| Accounts | Data Source | The data source for accounts. |
| Total Premium | Filter | Filters accounts with a total premium that's less than $100,000. |
| High-Value Customers | Writeback Object | The dataset containing the list of high-value accounts. |
| Accounts and Policies | Join | Joins insurance policies with accounts. |
| Accounts with Claims and Policies | Join | Joins insurance policies and claims with accounts. |
| Dependents and Properties | Join | Adds number of assets and dependents to the dataset. |
| Claims and Policies | Join | Joins claim details with insurance policy details. |
| Customer Since | Formula | Calculates the number of years between the account creation date and the current date. |
| Total Claim Payout and Claim Count | Groups And Aggregate | Calculates the total claim payout and the total claim count. |
| Total Premium | Groups And Aggregate | The total premium amount received from an account. |