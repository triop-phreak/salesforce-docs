---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3aeb2072bd77d8578cfb02542144c7d0f8afdfb50ae80f3241b774e061ec3a25
title: Clone and Update Sales Concierge Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_sales_conc_for_cust_clone_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_sales_conc_for_cust_clone_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d829bf0c857de25f9dd5561beaafbd31ceeb76c32516da7e14639d148e8d96d
description: Replace the service process ID and header image URL placeholders in the flows, and configure the case-creation email. The cloned Get Request Type flow overrides the original.
products:
  - Automotive
release: "264"
---
# Clone and Update Sales Concierge Flows

Replace the service process ID and header image URL placeholders in the flows, and configure the case-creation email. The cloned Get Request Type flow overrides the original.

### Required Editions

| User Permissions Needed |
| --- |
| To create and edit a flow: Manage Flow |

Complete Install the Sales Concierge Service Process Template and copy the Product2 record ID.

Two kinds of replacements are required. Replace the service process ID with the Product2 ID that you copied after template activation. Replace the header image URL with the document link for the image that appears in customer emails and request pages.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Clone and activate Get Request Type (SlsCncrgSvcProc\_\_GetRequestType) without other changes.
    
    The Process Sales Concierge Request flow calls this flow. The cloned flow overrides the original.
3. Open the Notify Customer of Case Creation flow (SlsCncrgAgntIndCC\_\_NoteCustCaseCrea).
    1. Open the Send Case Details Email element.
    2. Set Sender Type to Org-Wide Email Address.
    3. Set Sender Email Address to the org-wide email address that you want customers to receive.
    4. Save your changes.
4. **Optional:** Upload the header image that appears in customer emails and request pages.
    1. In Salesforce Classic, go to Documents and upload the header image.
    2. Open the document and copy the view-document link.
5. Clone each flow that requires the service process ID, replace the placeholder with the Product2 ID, and activate the cloned flow.
    
     
    | Flow | Field to Replace |
    | --- | --- |
    | Create Case for Vehicle Appraisal (SlsCncrgAgntAutoCC\_\_CreaVehAprslCase) | Constant ServiceProcessDefinitionProductId. Placeholder: <Placeholder ServiceProcess Product Id> |
    | Create Case for Quote Request (SlsCncrgAgntIndCC\_\_CreaCaseQuotRqst) | Constant ServiceProcessDefinitionProductId. Placeholder: <Placeholder ServiceProcess Product Id> |
    | Create Opportunity Service Request Case (SlsCncrgAgntIndCC\_\_CreaOppSvcRqstCase) | Constant ServiceProcessDefinitionProductId. Placeholder: <Placeholder ServiceProcess Product Id> |
    | Process Sales Concierge Request (SlsCncrgSvcProc\_\_ProcSlsCncrgSvcRqst) | Start trigger filter formula: {!$Record.Product.Id}= Placeholder: {{PlaceholderServiceProcessId}} |
6. Clone each flow that requires the header image URL, replace the placeholder with the document link, and activate the cloned flow.
    
     
    | Flow | Field to Replace |
    | --- | --- |
    | Process Vehicle Appraisal Request (SlsCncrgAutoSvcProc\_\_ProcVehAprslRqst) | Constant HeaderImageUrl (Optional) |
    | Notify Customer of Case Creation (SlsCncrgAgntIndCC\_\_NoteCustCaseCrea) | Variable headerImageUrl (Optional) |
7. Add the ECM Service Catalog Attributes Lightning web component to the Case Lightning page so service reps can view service request attributes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Change the ownership of the cases that the agent creates so that the fulfillment flows don't run in the context of the external Customer Community Plus user. Reassign case ownership to an internal user or queue. For guidance, see [Lead or Case Ownership Changed Automatically in Salesforce](https://help.salesforce.com/s/articleView?id=000385929&type=1&language=en_US).

Leave these supporting flows unchanged after you clone and activate Get Request Type: Create Quote from Opportunity (SlsCncrgSvcProc\_\_ProcQuoteCreaFromOpp) and Create Opportunity from Case (SlsCncrgSvcProc\_\_CreaOppFromCase).