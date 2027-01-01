---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b079279769211199b85aa398b40599065310fc5354ccc1ef900f20e0fa50b78
title: Find Issues with Data Processing Engine Definition Runs in CRM Analytics (CRMA)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_monitor_crma.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_monitor_crma.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5efd9dd5bd3f27ff513318159f094c42c778bdbaea53bab3a9412191f4a0a12
description: During a definition's run on CRMA, data from the definition's data sources are synced and then a recipe transforms the data in CRMA. When a run fails or the results are incorrect, you can find the reasons behind the issues in CRMA.
products:
  - Cross Cloud
release: "264"
---
# Find Issues with Data Processing Engine Definition Runs in CRM Analytics (CRMA)

During a definition's run on CRMA, data from the definition's data sources are synced and then a recipe transforms the data in CRMA. When a run fails or the results are incorrect, you can find the reasons behind the issues in CRMA.

- **[Track CRM Analytics (CRMA) Data Sync Status of Definition Runs](https://help.salesforce.com/s/articleView?id=ind.dpe_monitor_data_manager.htm&release=264.0.0&type=5)**  
    When you run a definition, the data sync jobs run to extract data from each Salesforce object that’s selected as a data source. For example, if the definition pulls data from the Opportunity and Account objects, a separate data sync appears for each object. After the data syncs are complete, the definition runs. To view the status of data syncs and Data Processing Engine definitions, use the Monitor tab on Data Manager.
- **[Learn About Issues in Your Data Processing Engine Definition by Using CRM Analytics (CRMA) Recipe](https://help.salesforce.com/s/articleView?id=ind.dpe_check_definition_issues_recipe.htm&release=264.0.0&type=5)**  
    Use the Data Manager to determine why a definition isn’t writing back results.The definition's design or the data available in the org can cause the issues.