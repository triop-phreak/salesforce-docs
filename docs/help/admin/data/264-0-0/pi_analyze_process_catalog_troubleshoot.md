---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 759ac4940a3a5896dad38c2cfbeca79eccdd22fa1d1282765391d3b83d57aff2
title: Troubleshoot Process Catalog Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_process_catalog_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_process_catalog_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20cac22a405ad8fcff953e8b0b6edbb50a416e148ab8cfa53e0b87902880ee1f
description: Get tips for solving the most common process catalog setup errors in Apromore.
products:
  - Data 360
release: "264"
---
# Troubleshoot Process Catalog Setup

Get tips for solving the most common process catalog setup errors in Apromore.

 
| Error | Troubleshooting Suggestions |
| --- | --- |
| The **From process catalog** option is missing from the **\+ Add new** menu. | Make sure you have the Manage pipelines permission. |
| The process catalog opens to an empty or error state. | Contact your Salesforce administrator to verify that catalog deployment provisioning completed for your org. |
| Specific dashboards, KPIs, or metrics don't appear in the list. | Verify that you have the Edit dashboards and Edit KPIs permissions. If your permissions are correct, the process template might contain only a pipeline definition without analytics assets. |
| The pipeline completed, but no assets appear in the workspace. | Check the pipeline run history to verify that extraction succeeded and registered an event log. Apromore creates assets only after the event log exists. |
| Only some of the selected assets appear in the folder. | Apromore keeps all successful assets and retries failed assets on the next scheduled pipeline run. If assets still don't appear after the next run, contact Salesforce Customer Support and provide the pipeline name and the names of the missing assets. |
| Duplicate pipelines and assets appear in the workspace. | Each process catalog run creates a new pipeline and asset bundle. Delete redundant pipelines and orphaned assets from your workspace folder. |