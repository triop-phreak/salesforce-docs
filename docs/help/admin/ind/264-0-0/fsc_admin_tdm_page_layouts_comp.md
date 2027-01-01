---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f3dbc26a66f1b5d0765e19576fdaad03c782bfee8ef357aa62cc68e3d61e89c
title: Page Layouts and Components for Transaction Dispute Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tdm_page_layouts_comp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_page_layouts_comp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f694babfb7679ba35cb738fe4dacaa2e8ef97cbdd84f0786197b12711d2716c5
description: To give your service representatives and dispute specialists a unified workspace, customize the page layouts for the Case and Dispute Item objects. Add Source System ID field, and Lightning components, such as Case Details and Record Stage Overview to show the dispute's progress and integration status.
products:
  - Financial Services
release: "264"
---
# Page Layouts and Components for Transaction Dispute Management

To give your service representatives and dispute specialists a unified workspace, customize the page layouts for the Case and Dispute Item objects. Add Source System ID field, and Lightning components, such as Case Details and Record Stage Overview to show the dispute's progress and integration status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[Customize the Page Layouts with Source System ID for Transaction Dispute Management](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_customize_the_page_layouts_with_source_system_id.htm&release=264.0.0&type=5)**  
    Add the Source System ID field to the Financial Account and Account page layouts. This field shows the ID of the record in the core banking system. The ID determines which account to pull data from in the core banking system.
- **[Configure Picklist Values for a Dispute Request](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_picklist_values.htm&release=264.0.0&type=5)**  
    To track the type and status of a dispute accurately, add the required picklist values to your dispute-related objects. Use these values to classify disputes, such as fraud or processing errors, and map your Salesforce record statuses to the specific lifecycle stages required by payment networks.
- **[Add Related Lists to the Page Layout for Transaction Dispute Management](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_related_lists_to_the_page_layout.htm&release=264.0.0&type=5)**  
    When a dispute request is submitted, case, dispute, dispute items, document checklist items, and assessment records are created. To track and monitor disputes, add these records as related lists to the page layouts.
- **[Add the Case Details Lightning Component to Show Transaction Dispute Data](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_the_case_details_lightning_component_to_the_case_record_page.htm&release=264.0.0&type=5)**  
    To show your agents all the data attributes associated with a service process request for a case, add the Case Details Lightning component to the case record page.
- **[Add the Record Stage Overview Lightning Component to the Dispute Item Record Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_add_record_stage_overview_lightning_component_to_dispute_item_record_page.htm&release=264.0.0&type=5)**  
    Give your dispute case owners a comprehensive view of the stages and the steps to be performed in the chargeback and second presentment processes.
- **[Add the Integration Execution Status Lightning Component to the Dispute Item Record Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_add_integration_execution_status_lightning_component_to_dispute_item_record_page.htm&release=264.0.0&type=5)**  
    Show your dispute case owners the execution status of integration callouts. These callouts are added in the stage management plan to initiate chargeback and to review second presentment.