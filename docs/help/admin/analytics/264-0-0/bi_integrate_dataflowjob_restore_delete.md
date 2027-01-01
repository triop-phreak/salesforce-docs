---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1ea2ffb2ed93caf5c1556de7e76a474eefc9d5e888b68f1de462468d7c2f607
title: Restore a Previous Version of a Dataflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_dataflowjob_restore_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_dataflowjob_restore_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf64e269a0dce1e9bd17efcbd83d9d78bd530220f12c59352bfa47a4b99ba4c3
description: CRM Analytics uses version history to create copies of dataflows when you edit them so you can restore a previous version.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Restore a Previous Version of a Dataflow

CRM Analytics uses version history to create copies of dataflows when you edit them so you can restore a previous version.

1. In CRM Analytics, click **Data Manager** in the left pane. Data Manager opens to the Monitor tab with the Jobs view selected.
2. Click the **Dataflows & Recipes** tab.
3. ![Restore or delete a version of a dataflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataflow_history.png)
    
    Open a dataflow, then click the history icon (1). All versions of the dataflow appear in the **Versions** panel (2), with the live version on top.
4. Revert to a previous version by clicking its name, such as _Change 2_, then click **Update Dataflow** (3).
5. To delete a previous version, click the dropdown (4) and click **Delete**.

For details, see [Backup and Restore Previous Versions of Analytics Assets with History API](https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-asset-history.html).