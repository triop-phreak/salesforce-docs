---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e6dac09179a32c6af26a72a4bde66857eabc537f9ade31b0f0b000324d69e5a
title: Set a Default Assignment Rule for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_set_a_default_assignment_rule_for_it_services.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_set_a_default_assignment_rule_for_it_services.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d13158663f815d13ca004bd831d2c0332c688e5dd4d3712f61505a4f065c509
description: Set a default assignment rule for an object so matching records are routed using the selected assignment rule. You can create multiple assignment rules for an object, but only one assignment rule can be active at a time for an object.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set a Default Assignment Rule for IT Services

Set a default assignment rule for an object so matching records are routed using the selected assignment rule. You can create multiple assignment rules for an object, but only one assignment rule can be active at a time for an object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

1. From the App Launcher, go to **IT Service Desk**.
2. Switch to **IT Services Assignment** from the navigation menu.
3. On the IT Services Assignment page, click **Activate Assignment Rules**.
4. Select **Manage**.
5. Select the object you want to associate the assignment rule for.
    
    You can select from:
    
    - Incident
    - Problem
    - Change Request
    - Release
    - Service Request
6. From the **Assignment Rule Name** dropdown, select an assignment rule or remove an existing assignment rule mapping.
    
    When you select No assignment rule, records for the selected object are no longer routed using a default assignment rule.
7. Select the assignment rule you created from the **Assignment Rule Name** dropdown.
8. Save the changes.