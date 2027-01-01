---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0963ec64aeff0e95d5680069655fa82a67af647f2fe93bd181bee44873342d3a
title: Prepare Your Org and Authorize Your Users for Banking Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agents_banking_ser_asst_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agents_banking_ser_asst_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f075f68894e62a394120c3c4d1060e6b43a411f2744529b0eb4d31369d11c380
description: Before you get started with Banking Service Assistant, provision the required add-on licenses, turn on the dependent features, and configure field-level security for the Case object to support banking requests.
products:
  - Financial Services
release: "264"
---
# Prepare Your Org and Authorize Your Users for Banking Service Assistant

Before you get started with Banking Service Assistant, provision the required add-on licenses, turn on the dependent features, and configure field-level security for the Case object to support banking requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

Verify that your org is provisioned with these add-on licenses:

- Service Planner Agent User
- Service Planner Access
- BREDesignerAddon
- FSCServiceAddOn
- ServicePlannerAddOn
- IndustriesServiceExcellenceAddOn
- OmnistudioDesignerAddOn
- OmnistudioRuntimeAddOn
- UnifiedCatalogAddOn
- UniversalCreditMetering
- EinsteinSRAgentforce
- RecordCompanionAddon

1. Assign permission set.
    1. From Setup, in the Quick Find box, enter `Users`, and then select **Users**.
    2. In the list view, click the user’s name to view the user details page.
    3. Scroll down to the Permission Set Assignments section, and then click **Edit Assignments**.
    4. Select these permission sets:
        
        - FSC Service
        - Industry Service Excellence
        - Omnistudio User
        - Prompt Template User
        - Service Planner User
        - Service Planner Agent User
        - Agentforce Service Agent User
        - Unified Catalog Admin
        - Rule Engine Runtime
        - Complaint Management Access for AI Agent
        - Einstein for Financial Services
        - Service Cloud User
    5. Click **Add**.
    6. Save your changes.
2. Configure field-level security for the AccountId field and the SourceId field on the Case object.
    1. In Setup, go to **Object Manager**.
    2. In the Quick Find box, enter `case`, and then select **Case**.
    3. Select **Fields & Relationships**.
    4. Select **AccountId**, and click **Set Field-Level Security**.
    5. Select **Visible** and deselect **Read-Only** for all the profiles.
    6. Repeat steps 2.a to 2.e for field-level security for the **SourceId** field on the Case object.
    7. Save your changes.