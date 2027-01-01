---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c013a4ee1e551426fc95e7e9917cf2b4cd50d16b1ef382671831a8c627d9a6a
title: Connect Regrello with Apromore
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_agentforce_operations.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_agentforce_operations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fad85ba5cb61c4185d0b79c932d1bae32b228eeb59bebe292726c51be6ae5e66
description: Analyze processes that run in Regrello directly in Apromore without writing code or manually exporting data.
products:
  - Data 360
release: "264"
---
# Connect Regrello with Apromore

Analyze processes that run in Regrello directly in Apromore without writing code or manually exporting data.

When your process runs in Regrello, analyze it in Apromore without writing code or manually exporting data. Regrello automates your process as a blueprint. Apromore builds an event log and a ready-made dashboard from each blueprint's execution data so you can monitor performance, pinpoint bottlenecks, and quantify the impact of every change.

## Before You Begin

Connect Regrello to your org, and make sure that the workflow execution data is streaming into Salesforce Data 360 before you create the pipeline. Your Salesforce Solution Engineer and administrator set up this connection once during onboarding. It requires a single shared identity provider, such as Okta, Microsoft Entra ID, or Ping, used across both products. The Salesforce data foundation (Data 360) is included, so no separate purchase is required.

## How the Pipeline Maps Data

The Regrello pipeline wizard lists only the blueprints from your connected Regrello workspace. A Regrello pipeline builds an event log from workflow execution data. Because the structure of the data is known in advance, the wizard maps the columns automatically.

 
| Workflow Field | Maps to Process Attribute |
| --- | --- |
| workflow\_id | Case ID |
| task | Activity |
| completed\_by | Resource |
| task\_actual\_start\_date | Start timestamp |
| task\_actual\_completed\_date | End timestamp |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_important.png)

Important You analyze one blueprint at a time. Each pipeline builds an event log from a single blueprint's data, so you can't compare or combine multiple blueprints in one view.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note Workflow data is near-live and typically appears within 2 to 2.5 hours after a workflow runs. A new blueprint shows no data until it has run at least once.

- **[Create a Regrello Pipeline](https://help.salesforce.com/s/articleView?id=data.pi_connect_agentforce_operations_create.htm&release=264.0.0&type=5)**  
    Create a pipeline in the Pipeline wizard to build an event log from a Regrello blueprint's workflow execution data.
- **[Regrello Workflow Dashboards](https://help.salesforce.com/s/articleView?id=data.pi_connect_agentforce_operations_dashboards.htm&release=264.0.0&type=5)**  
    Open a ready-made Apromore dashboard for a running blueprint directly from Regrello to see workflow performance without building a view from scratch.
- **[Build a Regrello Blueprint From a Process Model](https://help.salesforce.com/s/articleView?id=data.pi_connect_agentforce_operations_build_blueprint.htm&release=264.0.0&type=5)**  
    Turn a Business Process Model and Notation (BPMN) process model in Apromore into a draft blueprint in Regrello so your automation starts from how your process actually runs, without manual rebuilding.