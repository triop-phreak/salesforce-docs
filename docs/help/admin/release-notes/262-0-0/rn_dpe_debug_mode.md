---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 495d6bdbcc8a939c06388c842b810293082b7e99ef8509af6a3c92b7ab44fda8
title: Troubleshoot Data Processing Engine Definitions with Debug Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_dpe_debug_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dpe_debug_mode.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad24c64005e554be241907eccbc7fc494ebb62adbf223fe3cdf8ab1d58eef9d8
description: Pinpoint and resolve issues in Data Processing Engine (DPE) definitions faster by debugging them directly in the DPE builder for CRM Analytics runtime. Instead of waiting for full writeback runs or creating temporary nodes, reduce troubleshooting time by inspecting filtered datasets and intermediate transformation stages before the final writeback.
products:
  - Cross Cloud
release: "262"
---
# Troubleshoot Data Processing Engine Definitions with Debug Mode

Pinpoint and resolve issues in Data Processing Engine (DPE) definitions faster by debugging them directly in the DPE builder for CRM Analytics runtime. Instead of waiting for full writeback runs or creating temporary nodes, reduce troubleshooting time by inspecting filtered datasets and intermediate transformation stages before the final writeback.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Unlimited, and Developer editions where Data Processing Engine is available.

**How:** In the Data Processing Engine builder, click **Run Definition** and select the debug options. Set data source filters and select up to 20 transformation nodes to inspect. After the run completes, go to Monitor Workflow Services to review the output record counts for each selected checkpoint node and download record results in CSV format to verify data transformations.