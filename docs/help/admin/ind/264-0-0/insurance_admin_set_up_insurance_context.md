---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd026444fe9636d9f513a4c78124b65cbb5440088bbfe31f1a13e4da69ddd2ba
title: Set Up the Context Service for Digital Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_set_up_insurance_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_insurance_context.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b0a3accd5fef78007fe045924d89215ef7576accecd078c790b79002d33595c
description: Simplify the sharing and consumption of business application data using Context Service. Acting as a generic module, Context Service forms a layer between applications and procedures, enabling easy retrieval and use of data across various industry clouds at every step of the process.
products:
  - Insurance
release: "264"
---
# Set Up the Context Service for Digital Insurance

Simplify the sharing and consumption of business application data using Context Service. Acting as a generic module, Context Service forms a layer between applications and procedures, enabling easy retrieval and use of data across various industry clouds at every step of the process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions of Industries clouds where Context Service is enabled</td></tr></tbody></table>

Using Context Service, your business users can enhance application performance by optimizing data access and eliminating redundant input. When an application sends a data request, the context fetches and loads all necessary data from the database onto itself. It then distributes the required data to specific processes to fulfill the application's request.

Watch this video to see how to set up the context service for Digital Insurance so that your business application data is easy to share and consume across processes.

If you aren’t able to watch the video in full screen, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-global/_corporate/images/play_btn.png) Set Up Insurance Context](https://salesforce.vidyard.com/watch/Xx9Vemwu6PvPU2fTu4axVM).

1. Grant users access to Context Service objects and features. See [Turn On Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&language=en_US&type=5).
2. Extend the InsuranceContext context definition and customize it with relevant attributes and tags. See [Extend the Insurance Context Definition for Digital Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_create_insurance_context_definition.htm&language=en_US&type=5).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Make sure that the InsuranceContext context definition includes the QuoteRecordType attribute and that the attribute is mapped to the Quote Record Type field on the Quote object.

- **[Extend the InsuranceContext Definition for Digital Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_create_insurance_context_definition.htm&release=264.0.0&type=5)**  
    Extend the InsuranceContext and customize it with relevant attributes and tags.