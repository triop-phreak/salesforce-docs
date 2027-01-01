---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 042c9c27245a1dc2bec93a4e0ef401ddf48787f5049e96398a031b1cfac646ff
title: Action Plans and Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_action_plans_and_service_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_action_plans_and_service_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdc352eafa42560fb55543bc8569956986b4e35103cba493861dcc0aaece67fb
description: Action Plans provide predefined tasks, deadlines, and owners for Unified Catalog service processes. When an action plan template is linked to a service process, the configured action plan generates the work required to resolve or fulfill a request.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Action Plans and Service Processes

Action Plans provide predefined tasks, deadlines, and owners for Unified Catalog service processes. When an action plan template is linked to a service process, the configured action plan generates the work required to resolve or fulfill a request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with Unified Catalog and Action Plans.</td></tr></tbody></table>

## Action Plans for Each Process Type

Unified Catalog supports Case, Incident, and Service Request process types for interactions across different channels. Link an action plan template to a service process to provide the tasks appropriate for its process type.

  
| Process Type | Scenario | Action Plan |
| --- | --- | --- |
| Incident | A user reports a login failure through a mobile app. | The Incident action plan generates high-priority tasks for security triage, log analysis, and a user password reset. |
| Case | A user submits a general inquiry through a self-service portal. | The Case action plan provides compliance tasks to validate identity, review statement history, and send a resolution email. |
| Service Request | A user requests a new laptop through the catalog. | The Service Request action plan generates tasks for the IT procurement team to verify inventory, configure hardware, and schedule delivery. |

## Action Plan Capabilities

Action Plans support service processes in these ways:

- **Automated task generation:** A linked action plan template generates a predefined set of tasks when the configured action plan is triggered.
- **Role-based accountability:** Assign tasks to roles or queues, such as Legal Review or Technical Support, so that work continues when team membership changes.
- **Dynamic deadlines:** **Offset Days** calculates task due dates relative to the request start date to help teams meet service-level agreement (SLA) targets.
- **Process consistency:** Standard task sequences help teams follow the same steps for a process type, which supports consistent data and compliance.
- **Real-time progress tracking:** The request record shows the completion status of fulfillment tasks so that service teams can track progress through the request lifecycle.

- **[Add an Action Plan to a Unified Catalog Record](https://help.salesforce.com/s/articleView?id=ind.uc_implement_action_plans_in_unified_catalog.htm&release=264.0.0&type=5)**  
    Create an action plan from a template on an existing Case, Incident, or Service Request record. The action plan provides the assigned team with predefined tasks and deadlines for resolving or fulfilling the request.