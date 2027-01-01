---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1e155aed180cd593dbfc127582979cb930ad7f67b579a6ca1b5bd06890c5560
title: Data Detect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_data_detect.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_data_detect.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4501a1dc8874353918244fca4b829c84d9577797ecd14dd91d012acf14b577bc
description: Data Detect scan scope and scale increase to handle 100 objects with unlimited fields. You can now scan for custom keywords alongside structured sensitive data to improve regulatory compliance and flag sensitive internal terminology. With the availability of a Standalone License for Data Detect, you can understand your Personally Identifiable Information (PII) exposure. Or, run a scan without needing to purchase the full Shield bundle.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Data Detect

Data Detect scan scope and scale increase to handle 100 objects with unlimited fields. You can now scan for custom keywords alongside structured sensitive data to improve regulatory compliance and flag sensitive internal terminology. With the availability of a Standalone License for Data Detect, you can understand your Personally Identifiable Information (PII) exposure. Or, run a scan without needing to purchase the full Shield bundle.

- **[Increase Data Detect Scan Scope and Scale](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_data_detect_scan_scale_scope.htm&release=260&type=5)**  
    Now, you can create or edit a scan with 100 objects to include an unlimited number of fields and historical records. This means performing comprehensive data integrity and compliance scans across a broader dataset in a single operation.
- **[Scan for Custom Keywords with Data Detect](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_data_detect_custom_keywords.htm&release=260&type=5)**  
    Improve operational and regulatory compliance by identifying specific, sensitive exact words or phrases within your data. You can now optionally scan for custom keywords alongside structured sensitive data (custom patterns) when creating a Data Detect policy.
- **[Purchase a Standalone License for Data Detect](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_data_detect_standalone_license.htm&release=260&type=5)**  
    You can now acquire Data Detect without purchasing the full Shield bundle. The system is configured to validate the presence of this new, dedicated license and provide access to all Data Detect functionality.
- **[Access and Run Data Detect Scans and Results with REST APIs](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_data_detect_rest_apis.htm&release=260&type=5)**  
    Use programmatic access with Salesforce Data Detect with two new REST APIs that can run and view scan results. Retrieve (GET) returns the list of existing Data Detect policies with their details. Scan posts the DataDetect policy scan for execution.
- **[Data Detect Legacy-Managed Package End of Support on February 1, 2026](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_data_detect_eos_mp.htm&release=260&type=5)**  
    Support and updates for the Data Detect Legacy-Managed Package (called Einstein Data Detect in the past) ended as of February 1, 2026. You can continue to use the Salesforce Data Detect Legacy-Managed Package during and after February 1, 2026; however, we recommend that you use the new Salesforce Data Detect app instead. The new Data Detect app is now part of the Shield app.