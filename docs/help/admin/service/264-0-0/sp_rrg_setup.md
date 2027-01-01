---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76d5d595d669cdad033b90683f1c3c5f19205f1f5a9282b0deb3b005568af0b2
title: Add Related Record Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_rrg_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_rrg_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d820f35423865ab09a50410485cc8aa574c87f3776c520815f798f46973a9560
description: Ground service plans in related records, such as Account or Contact, to provide more contextual and detailed service plans.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Add Related Record Data

Ground service plans in related records, such as Account or Contact, to provide more contextual and detailed service plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Related records are an optional grounding source. You can ground Service Assistant on related records to provide more detailed and customer-specific service plans.

You turn on related-record grounding per object on the Service Assistant Setup page. After you turn it on, each object has its own setup steps for the related records you want to ground on.

How Service Assistant processes and grounds the related-record data also differs by object. For full details, review the reference guidance for each object in [Grounding with Related Records](https://help.salesforce.com/s/articleView?id=service.sp_rrg.htm&type=5&language=en_US).

- **[Set Up Related Record Grounding for Case (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_mvg_setup.htm&release=264.0.0&type=5)**  
    Ground service plans on messaging sessions and voice call records that are associated with the case.
- **[Set Up Related Record Grounding for Messaging (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_rrg_setup_msg.htm&release=264.0.0&type=5)**  
    Ground messaging service plans in related records using a prompt template.
- **[Set Up Related Record Grounding for Voice (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_rrg_setup_vc.htm&release=264.0.0&type=5)**  
    Ground voice service plans in related records using a prompt template and flow.