---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efd58606c83662b34deec6c7de0aa61a495f56d8922cdb2a06365d7a7f8348c4
title: CSV-Based Decision Table Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_csv_based_decision_table_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_csv_based_decision_table_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5d0a9959cebba1a3aff47ae77d2e6915fc122d434a20ed6aa261755d0b6faee
description: Before configuring a CSV-Based Decision Table, keep these points in mind.
products:
  - Revenue Cloud
release: "264"
---
# CSV-Based Decision Table Limitations

Before configuring a CSV-Based Decision Table, keep these points in mind.

- Salesforce Pricing doesn’t support CSV-based decision tables with pricing discovery.
- Salesforce Pricing doesn’t recommend or support creating multiple versions for CSV-based decision tables. If multiple versions are created, Salesforce Pricing reads the decision table CSV version that is active on the current date.
- You can’t use CSV-based decision tables with the Attribute-Based Price element or with the Price Tracking element’s Save operation. However, the Get operation continues to work.
- The Enable Multiple Output Resolution checkbox isn’t supported. Don’t enable this function when you use a CSV-based decision table.
- The real-time option isn’t supported for handling CSV data on a quote.
- SOQL queries aren’t supported with CSV-based decision tables.
- Salesforce Pricing doesn’t provide standard CSV files with this feature. Download the sample template from your specific decision table version, and populate it manually.
- Salesforce Pricing doesn’t pass a custom date value to CSV-based decision tables. It uses the current system date and time. If multiple versions are valid on the current date, the highest-ranked version is selected.
- CSV-based decision tables support only Datetime, Text, Boolean, and Number data types. Currency isn’t supported as an input rule variable parameter.
- Previously created CSV-based decision tables remain unversioned. These tables continue to work in pricing procedures, but built-in versioning isn’t available for them.

#### See Also

- [Decision Table](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine_default_limits.html&language=en_US)