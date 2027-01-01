---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c380fcacf8284c067c6a91dcbebc42dc6b37c6e4584eeb2d896160c33eae0a8c
title: Configure Custom Field Extraction for Request for Proposal Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_request_for_proposal_mgmt_field_extraction_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_field_extraction_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc384e6d0e23c7e7c21245e03764b4dd2468e3ee8ea5358a8c764243ec247c4f
description: Request for Proposal Management (RFP) management uses AI to read an uploaded RFP and extract key details into a summary record. By default, the AI extracts a standard set of data points. When your business needs additional information from every RFP, you can add custom fields and instruct the AI to populate them.
products:
  - Media
release: "264"
---
# Configure Custom Field Extraction for Request for Proposal Management

Request for Proposal Management (RFP) management uses AI to read an uploaded RFP and extract key details into a summary record. By default, the AI extracts a standard set of data points. When your business needs additional information from every RFP, you can add custom fields and instruct the AI to populate them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth and Media Cloud- Advanced</td></tr></tbody></table>

Setting up custom field extraction involves three configuration tasks that you complete as an admin. As you create each custom field, note its API name, such as `Target_Audience__c`. You need the API name when you add the field to the AI prompt and when you reference it in flow logic.

- **[Create Custom Fields on the Request for Proposal Summary Object](https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_create_object_fields.htm&release=264.0.0&type=5)**  
    Create a field on the Request for Proposal Summary Version object for each data point you want AI to extract. The field is the destination that extraction writes to.
- **[Update the AI Prompt Template for Request for Proposal](https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_update_prompt_template.htm&release=264.0.0&type=5)**  
    Add each custom field to the Request for Proposal Summary prompt. The AI then identifies and extracts the corresponding data point from the uploaded Request for Proposal (RFP).
- **[Add Custom Fields to the Request for Proposal User Interface](https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_expose_custom_fields_ui.htm&release=264.0.0&type=5)**  
    Add your custom fields to the record action and page layout. Users can then select them during extraction and see the extracted values on the Request for Proposal (RFP) record.