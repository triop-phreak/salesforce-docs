---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2aa88da23df03ff4f0c2cd7a7589be8e94e78ee119272af31f5017b108fc73c7
title: Industry-Related Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_industry_related_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_industry_related_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40c9cf685916d422345f4f5bfedb12805192f20be3331f1e2ebdd75e11fac03b
description: Use Industry-Related Policies Data Processing Engine Template to get a list of policies related to an industry.
products:
  - Insurance
release: "264"
---
# Industry-Related Policies

Use Industry-Related Policies Data Processing Engine Template to get a list of policies related to an industry.

The Industry-Related Policies Data Processing Engine template includes these key nodes:

  
| Node Name | Node Type | Description |
| --- | --- | --- |
| Insurance Policies | Data Source | The data source for insurance policies. |
| Accounts | Data Source | The data source for accounts. |
| Status and Type | Filter | Filters insurance policies based on their status and type. |
| Industry-Related Policies | Writeback Object | The dataset containing insurance policies related to an industry. |
| Accounts and Policies | Join | Joins insurance policies details with accounts. |
| Dependents and Properties | Join | Adds number of assets and dependents to the dataset. |
| Total Premium | Groups And Aggregate | Calculates the total premium amount received from an account. |