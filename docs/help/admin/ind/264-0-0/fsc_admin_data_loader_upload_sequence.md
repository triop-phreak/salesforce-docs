---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0d2eb52d3dcac33f8ac08d1b95dde45ee327621c2c5af0ae592e78e2a91119d
title: Work with Data in Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_loader_upload_sequence.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_loader_upload_sequence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b435feba1c92bfb79376d8fe6d808e4f06bf754aa2c70a2f28f3e53b37ce4b0e
description: Integrating data from custodians, banking systems, financial planning, portfolio management, asset aggregation, and all the other platforms that support your front- to back-office is a major implementation task. If you use Data Loader to bulk import data, we recommend a sequence for exporting and importing the initial objects.
products:
  - Financial Services
release: "264"
---
# Work with Data in Financial Services Cloud

Integrating data from custodians, banking systems, financial planning, portfolio management, asset aggregation, and all the other platforms that support your front- to back-office is a major implementation task. If you use Data Loader to bulk import data, we recommend a sequence for exporting and importing the initial objects.

When uploading the data:

- Maintain consistent naming conventions for the account and contact parts of individual clients.
- Don’t upload financial transaction data that could override fields that are automatically calculated in Financial Services Cloud, doing so will affect other field values and roll-up summaries.

We recommend this sequence for uploading individual, group, and financial account data - Individuals, Identification documents, Employment, Education, Relationship groups, Individuals’ relationships to groups, Charges and Fees, Financial accounts, Cards, Financial account transactions, Billing statements, Securities, and Financial Holdings. Continue with the remaining objects in any sequence.

- **[Upload Data for Individuals Using Data Loader](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_loader_upload_clients.htm&release=264.0.0&type=5)**  
    Start by uploading data about individuals using Data Loader. First upload Account data, then, if your org uses the individual model, Contact data. You can then add identification documents, employment, and education details that you hold for individuals.
- **[Upload Household Data Using Data Loader](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_loader_upload_hhs.htm&release=264.0.0&type=5)**  
    Upload data about households using Data Loader.
- **[Relate Individuals to Households Using Data Loader](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_loader_relate_clients_hhs.htm&release=264.0.0&type=5)**  
    Relate individuals to households using Data Loader.
- **[Upload Financial Account Data Using Data Loader](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_loader_upload_fin_accts.htm&release=264.0.0&type=5)**  
    Add data about individuals’ financial accounts using Data Loader.
- **[Display Detailed Error Messages to Users](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_show_detailed_errors.htm&release=264.0.0&type=5)**  
    Expedite debugging for your users with detailed error messages that provide insight into field-level security restrictions.