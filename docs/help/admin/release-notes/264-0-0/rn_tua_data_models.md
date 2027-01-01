---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8ad121fc501411a4c65a186965dcf55041c2dadb717d096e5f8e6c3612ce902
title: New Features for Data in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_data_models.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_data_models.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3501440111dccd8bdee290a72a2e3300120afb6d05c2170742a65567f2e40521
description: Bring in data from any source and inspect it to ensure data integrity. Create a single source of truth for reliable, governed, reusable models, and streamlined data management.
products:
  - Cross Cloud
release: "264"
---
# New Features for Data in Tableau Next

Bring in data from any source and inspect it to ensure data integrity. Create a single source of truth for reliable, governed, reusable models, and streamlined data management.

- **[Set the Right Primary Key and Category for a Data Lake Object](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_dlo_primary_key_category.htm&release=264.0.0&type=5)**  
    Review and update the primary key and category when you create a data lake object (DLO) from a data connection. For source objects with defined primary keys, the key auto-populates and is read-only. For source objects without a primary key, a default is provided that you can modify. The category defaults to Other, and you can change it to fit your data.
- **[View Expanded Data Lake Object Metadata and Manage Governance Tags in the Details Panel](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_dlo_details_panel.htm&release=264.0.0&type=5)**  
    The Details panel for a data lake object (DLO) shows more metadata, including the primary key, category, and source table. You can also add or remove governance tags directly from the Details panel to keep your DLOs classified without leaving the record.
- **[Manage External Systems Centrally with Named Credentials](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_named_credentials.htm&release=264.0.0&type=5)**  
    Store an external endpoint URL and authentication details one time as a named credential, then reuse it across multiple connections instead of hard coding them in each connector. Centralizing credential management improves security and simplifies governance because you update and review authentication details in one place. Named credentials support many connectors, including Airtable, HubSpot, Jira, Jira Service Desk, Monday, Pipedrive, ServiceNow, Shopify, SurveyMonkey, and WordPress.