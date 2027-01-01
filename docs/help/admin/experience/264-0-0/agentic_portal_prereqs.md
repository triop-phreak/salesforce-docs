---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3aacecf74c99d275135f40db790ac9bd3bdd30ff49516c1bf30ea27101765116
title: Prerequisites and Licenses for Agentic Portal Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/agentic_portal_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.agentic_portal_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b674277d7bc8adffdce56e7e92b66f53bf95b583f15b8ef865b047bc01925a5
description: Before you run the wizard, confirm your edition, add-on licenses, org access permission, and the Setup features it depends on.
products:
  - Experiences
release: "264"
---
# Prerequisites and Licenses for Agentic Portal Setup

Before you run the wizard, confirm your edition, add-on licenses, org access permission, and the Setup features it depends on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura and LWR Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires additional add-on licenses.</td></tr></tbody></table>

Enable these capabilities in this order. Enterprise Knowledge depends on Agent for Coworker, and Agent for Coworker depends on Data Cloud.

- Data Cloud: Provision Data Cloud on your org.
- Agent for Coworker: Enable Agent for Coworker. If you skip it, Enterprise Knowledge isn't enabled.
- Enterprise Knowledge: After the first two are on, Enterprise Knowledge is available for grounding.

## Required Licenses and Access Permission

The wizard checks for these during setup. If one is missing, the wizard shows what to add.

 
| License / Permission | Description |
| --- | --- |
| AgentforceSelfServiceResolutions add-on license | Required to run the wizard and access Agentic Portal capabilities. |
| SelfServiceConcierge org access permission | Grants permission to view and launch the Agentic Portal setup wizard. |

   
| License/Permission | Type | Description | Provided By |
| --- | --- | --- | --- |
| AgentforceSelfServiceResolutions | Add-on license | Includes the AgentforceSelfServicePlatformAccess platform license. | Account executive |
| ServiceQuickAsaAddOn | Add-on license | Enables the quick Agentforce Service Agent setup that the wizard uses. | Account executive |
| AgentforceServiceAgentAddon | Add-on license | Provides the Agentforce Service Agent used in the portal. | Account executive |
| EinsteinGPTCopilotAddOn | Add-on license | Provides the Einstein Copilot capacity that the agent needs. | Account executive |
| EinsteinGPTPlatformAddOn | Add-on license | Provides the Einstein Platform generative AI capacity that the portal's prompt templates and agent responses rely on. | Account executive |

## Required Features in Setup

Turn on Einstein, Agentforce, Digital Experiences, Knowledge, Enhanced Chat, and Agentforce Orchestrator. The Agentic Portal page in Salesforce Go shows each one as a checklist item.

![Turn on agentic portal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/turn_on_agentic_portal.png)

## Org Health Check

When you launch the wizard, a health check shows a dependency panel. Each row has a status indicator. For a row that needs attention, click **Fix** to open the Setup page or request flow for that dependency. After you fix it, click **Re-check**. The wizard can turn on some missing settings after you give consent once. A missing license can't be fixed this way.

Dependencies that the org health check verifies:

 
| Dependency | Requirement Verified |
| --- | --- |
| Experience Cloud site | Digital Experiences is on, and your org has an available site license. |
| Enhanced Chat | Enhanced Chat is on in Setup. |
| Agentforce Service Agent | At least one Agentforce Service Agent is provisioned, and the AgentforceServiceAgentAddon license is present. |
| Agentforce Orchestrator | Agentforce Orchestrator is on. |
| Licenses | The AgentforceSelfServiceResolutions add-on license and the SelfServiceConcierge permission are present. |