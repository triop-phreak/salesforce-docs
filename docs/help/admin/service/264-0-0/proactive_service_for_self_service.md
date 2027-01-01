---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a5a74de8c1ae006d3626601dd756337415636cea17629ed48bdf833e6e96aad
title: Proactive Service for Self-Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/proactive_service_for_self_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.proactive_service_for_self_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9894424a188926f05e84f1651549373cabb398107ccea54e079431cf4432d63b
description: Proactive Service leverages Data 360 and Agentforce to analyze customer and product activity signals, anticipate service needs, and guide customers toward self-service resolution through personalized outreach.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Proactive Service for Self-Service

Proactive Service leverages Data 360 and Agentforce to analyze customer and product activity signals, anticipate service needs, and guide customers toward self-service resolution through personalized outreach.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">LWR</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US&amp;type=5" target="_blank">Aura</a></td></tr></tbody></table>

Proactive Service shifts customer support from reactive to predictive. This solution drives automated fulfillment by connecting customers directly with the Agentforce Service agent or guided troubleshooting plans. This approach reduces the time that a customer spends on service interactions, leading to improved loyalty and efficiency and higher Customer Satisfaction (CSAT).

The feature operates across four interconnected stages:

- Detection: Identify a service-related signal (the What), and use Data 360 to create a dynamic watchlist of affected customers (the Who).
- Planning: Associate the watchlist with a specific resolution path, which can be either a pre-built Service Automation or an Agentforce Service agent topic.
- Outreach: Run personalized notifications through SMS or email to start the service interaction.
- Fulfillment: The customer completes the service action through the Proactive Service Campaign Handler or an interactive session with an Agentforce Service agent.

Data 360 monitors product telemetry and customer records. When data meets a defined threshold, the system adds the customer to a Service Campaign. The customer receives a notification with a link to an Experience Cloud site. Upon clicking the link, the Proactive Service Campaign Handler passes context variables to the Agentforce Service agent, which guides the customer to resolution.

- **[Set Up and Administer Proactive Service](https://help.salesforce.com/s/articleView?id=service.set_up_and_administer_proactive_service.htm&release=264.0.0&type=5)**  
    This section provides the sequential checklist for Salesforce admin to configure the Data 360 connections, install software, assign permissions, and set up the Agentforce troubleshooting infrastructure.