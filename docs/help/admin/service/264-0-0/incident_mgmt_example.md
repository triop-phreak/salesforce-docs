---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbb955e1574ba58fdafcc93d912de9efb255da827133bb3fa3ec3e445f1187bc
title: "Incident Lifecycle Example: A Day in the Life of an Incident Team"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/incident_mgmt_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.incident_mgmt_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c047d81a0b0a59c06c91a1ce0a3afd52e8e94e4e7ca3b9e063963077a369882
description: An incident manager at Take-Out notices a spike in customer cases coming from multiple channels, including email, chat, messaging, and phone, about errors with a new marketing discount code.
products:
  - Service Cloud
release: "264"
---
# Incident Lifecycle Example: A Day in the Life of an Incident Team

An incident manager at Take-Out notices a spike in customer cases coming from multiple channels, including email, chat, messaging, and phone, about errors with a new marketing discount code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![examples of discount code issues via email, chat bot, phone, and web](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/incident_management/incident_mgmt_takeout_channels.png)

1. The incident manager looks at new and open cases and sees dozens of cases about a malfunctioning discount code.
    
    ![Case list view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/incident_management/incident_mgmt_takeout_cases.png)
2. The incident manager creates an incident record. The incident record contains info about the discount code errors, which service territories are impacted, and the urgency level.
3. To track related cases while the incident is investigated and to remove incident-related issues from support rep queues, the incident manager links cases from the Case Related Issues related list.
    
    ![Incident page layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/incident_management/incident_mgmt_takeout_incident_layout.png)
4. A member of the incident resolution team is assigned the incident via Omni-Channel based on their expertise in discount code issues.
5. The incident owner launches the Change Case Owner to Incident Owner flows from the Actions & Recommendations component so that all linked cases now belong to them. Previous case owners can now go back to fielding new customer cases and aren’t distracted by cases related to the incident.
6. The incident owner searches for relevant knowledge articles in the Knowledge component, but they can’t find any known workarounds.
    
    ![No results in Knowledge component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/incident_management/incident_mgmt_takeout_kb_articles.png)
7. The incident owner decides to start a swarm in Slack with other subject matter experts using the Begin Swarming flow and Expert Finder. As a team, the discount code experts work together in the swarm to localize the issue, identify all impacted customers, and invite DevOps team members to collaborate on the resolution.
8. A member of the DevOps team creates a problem record in Salesforce to capture the problem details and investigate the root cause. The DevOps team gets to work debugging the issue, identifies impacted assets, and links the problem to the incident so that the incident owner can keep customers informed.
9. The incident owner adds a broadcast banner to the Take-Out site to alert authenticated users about the incident and to offer an alternate discount code to prevent further cases.
    
    ![Banner on Take-Out site](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/incident_management/incident_mgmt_takeout_banner_site.png)
10. As soon as the DevOps team identifies the bug that’s causing the discount code errors, a team member creates a change request to capture the steps to resolution.
11. From the change request, a DevOps member creates a work plan to outline the steps required to resolve the incident and restore the discount code.
    
    ![Work Plan component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/incident_management/incident_mgmt_takeout_change_request.png)
12. After all the steps are completed and verified, the incident response team launches an approval flow to get sign-off for the emergency fix from the Change Advisory Board.
13. After the fix is approved and the incident resolved, the incident team launches the Close Change Request & Related Issues flow from the Actions & Recommendations component. The flow automatically closes the change request and its related problem, incident, and cases.
    
    ![Success message for related issues closed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/incident_management/incident_mgmt_takeout_close_related.png)
14. The incident owner removes the banner from the Take-Out site and sends a broadcast email to all impacted customers to let them know that the discount code is working again.
15. The incident owner closes the swarm, and the team celebrates their quick thinking and collaboration in Slack.
    
    ![Celebration messages in Slack](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/incident_management/incident_mgmt_takeout_slack_celebration.png)