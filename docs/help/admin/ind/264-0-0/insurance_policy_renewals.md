---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c513c0c9e759760915b19a4ceadb57c64414fc686de0c3401ed4ee7ef095da8a
title: Policy Renewals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_policy_renewals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_policy_renewals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c69b7ea739f7d585f1cefafe1152645126b87dab98224e229219b2ebd8c925b
description: Use the Policy Renewals Data Processing Engine template to get a list of insurance policies that are up for renewal in the next 30 days.
products:
  - Insurance
release: "264"
---
# Policy Renewals

Use the Policy Renewals Data Processing Engine template to get a list of insurance policies that are up for renewal in the next 30 days.

Here are the key nodes used in the Data Processing Engine template:

  
| Node Name | Node Type | Description |
| --- | --- | --- |
| Insurance Policies | Data Source | The data source for insurance policies. |
| Status | Filter | Filters insurance policies that are in In Force and Unrenewed status. |
| Months before Renewal | Formula | Calculates the number of months between the policy renewal date and the current date. |
| Renewal Date | Filter | Filters the insurance policies that are expiring in the next 30 days. |
| Policy Renewals | Writeback Object | The dataset containing in-force and unrenewed insurance policies that are up for renewal in the next 15 days. |