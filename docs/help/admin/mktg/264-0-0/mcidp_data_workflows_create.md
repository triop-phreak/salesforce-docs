---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab1763cce5bb23f6758d3a6604e73a0531d0f09e2ed3a337ea7e1095864bc07c
title: Create a Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_workflows_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_workflows_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59f0e138d99490c23042c1d088dc12628438fcf6013ddecf281de1e99fe7a3ad
description: Create a workflow to set the order of when to execute data streams, reports, and actions. You can also chain workflows together so that the end of the workflow initiates the next workflow.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Workflow

Create a workflow to set the order of when to execute data streams, reports, and actions. You can also chain workflows together so that the end of the workflow initiates the next workflow.

1. On the Manage tab, select **Workflows**.
2. Click **Add New**.
3. Name the workflow, and select **Enable**.
4. To run the data streams only after the workflow is triggered, select **Convert all Data Streams to run only in Workflows**. For example, if a data stream receives a file via delivery information, the file processes after the workflow triggers.
5. To schedule the workflow, set the frequency and time.
6. In the Flow area, double-click an empty space.
7. Select the type of entity to include in the workflow: data stream, action, report, system event, or another workflow.
8. Select which entities to include in the workflow. An entity can be in multiple workflows.
9. Click **Add**.
10. To create more workflows, repeat the same process.
11. To connect between workflows, drag the cursor from the first workflow to the one you’re connecting it to.
    
    ![Worflow example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/dato_data_workflow_example.png)
    
    By default, if an entity in a workflow fails, the entire workflow doesn’t run. To enable the workflow to continue even if an entity fails, hover over the entity, click **Settings**, and select **Continue workflow on failure**.
12. Click **Save & Execute**.