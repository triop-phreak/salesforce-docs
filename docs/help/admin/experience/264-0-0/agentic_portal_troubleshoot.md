---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfaec73662706a295ca5f2101135570f507f57c00ff1e624a2dd6a19719e1ed2
title: Troubleshoot Agentic Portal Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/agentic_portal_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.agentic_portal_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d761a56013052de234f13a21993d82f38333312987cbaf670c0416acda950c80
description: Resolve common issues that block the wizard or the deployed portal.
products:
  - Experiences
release: "264"
---
# Troubleshoot Agentic Portal Setup

Resolve common issues that block the wizard or the deployed portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura and LWR Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires additional add-on licenses.</td></tr></tbody></table>

If your issue isn't listed, contact Salesforce Customer Support. Include your org ID and the error message.

 
| Issue | Resolution |
| --- | --- |
| The Agentic Portals tile isn't on Salesforce Go. | Confirm that the SelfServiceConcierge org access permission is on and that your org has the AgentforceSelfServiceResolutions add-on license. |
| The health check shows a row that needs attention. | Click **Fix** to open the Setup page or request flow, and then click **Re-check**. A missing license can't be fixed this way. |
| A user can't launch the wizard. | Confirm that the user has Modify All Data or Customize Application, and that SelfServiceConcierge is on for the org. |
| Enterprise Knowledge isn't available. | Confirm that Data Cloud and Agent for Coworker are on. Enterprise Knowledge isn't enabled without them. |
| Personalized recommendations don't appear. | Confirm that Data Cloud is on and that a Data Graph is selected. |