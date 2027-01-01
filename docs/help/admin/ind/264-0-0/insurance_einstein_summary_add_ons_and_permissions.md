---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69748d698e00849e249fa9e7117d4d6768211f8b280b13396c627801f7afcca0
title: Einstein Generative AI Add-Ons and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_einstein_summary_add_ons_and_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_einstein_summary_add_ons_and_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb739bd4695ad0d2b0c6f759681a4ed61a4bf77ff736ba26d83de8f0313bdaf3
description: Users leverage Einstein generative AI in their Salesforce org through supported editions, add-ons, and permissions.
products:
  - Insurance
release: "264"
---
# Einstein Generative AI Add-Ons and Permissions

Users leverage Einstein generative AI in their Salesforce org through supported editions, add-ons, and permissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong class="uicontrol">REQUIRED EDITIONS</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Performance</strong>, and <strong class="uicontrol">Unlimited</strong> Editions.</td></tr></tbody></table>

## Required Add-Ons

The products and add-on licenses in your Salesforce org determine whether you have the necessary flows and prompts to use Einstein generative AI. To use Einstein generative AI, you need these add-ons:

- Einstein GPT Platform
- Einstein for Service Innovations
- FSCServiceEinstein or FSCServiceAI

## Required Permissions

Einstein Summary works with Einstein GPT and Prompt Builder. So, you must assign these permission sets to your users:

- **Summarize Record Details:** Assign this permission to the users who use Einstein Summary.
- **Einstein GPT Prompt Template User:** Assign this permission to the users who use Prompt Builder.
- **Industry Service Excellence:** Assign this permission set to the users who use the Service Innovations Einstein: Get Engagement Interaction Details flow, Generate Engagement Interaction Summary prompt template, and Get Record Details invocable action.

To see what's included in a permission set, click **View Summary** on the permission set's detail page in Setup.