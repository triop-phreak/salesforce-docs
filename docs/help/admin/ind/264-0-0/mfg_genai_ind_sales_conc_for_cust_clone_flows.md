---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7274eaa34ae7c67de35e6a8bad14473b0c0b124038de6a6b48414eee814c6ff
title: Clone and Update Sales Concierge Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_ind_sales_conc_for_cust_clone_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_ind_sales_conc_for_cust_clone_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16519900062c27e617e79474cd1dd827b95e311fd9ffefc08f7d20da798bad1e
description: Replace the service process ID and header image URL placeholders in the flows, and configure the case-creation email. The cloned Get Request Type flow overrides the original.
products:
  - Manufacturing
release: "264"
---
# Clone and Update Sales Concierge Flows

Replace the service process ID and header image URL placeholders in the flows, and configure the case-creation email. The cloned Get Request Type flow overrides the original.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with the Agentforce for Manufacturing add-on or
                included in Agentforce 1 Manufacturing Edition. Requires each user to have the
                Agentforce for Manufacturing add-on to access the action.
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19618e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19618e72 ">To create and edit a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19618e72 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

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
    | Create Case for Asset Appraisal | Constant ServiceProcessDefinitionProductId. Placeholder: <Placeholder ServiceProcess Product Id> |
    | Create Case for Quote Request (SlsCncrgAgntIndCC\_\_CreaCaseQuotRqst) | Constant ServiceProcessDefinitionProductId. Placeholder: <Placeholder ServiceProcess Product Id> |
    | Create Opportunity Service Request Case (SlsCncrgAgntIndCC\_\_CreaOppSvcRqstCase) | Constant ServiceProcessDefinitionProductId. Placeholder: <Placeholder ServiceProcess Product Id> |
    | Process Sales Concierge Request (SlsCncrgSvcProc\_\_ProcSlsCncrgSvcRqst) | Start trigger filter formula: {!$Record.Product.Id} = Placeholder: {{PlaceholderServiceProcessId}} |
6. Clone each flow that requires the header image URL, replace the placeholder with the document link, and activate the cloned flow.
    
     
    | Flow | Field to Replace |
    | --- | --- |
    | Process Asset Appraisal Request | Constant HeaderImageUrl (Optional) |
    | Notify Customer of Case Creation (SlsCncrgAgntIndCC\_\_NoteCustCaseCrea) | Variable headerImageUrl (Optional) |
7. Add the ECM Service Catalog Attributes Lightning web component to the Case Lightning page so service reps can view service request attributes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note Change the ownership of the cases that the agent creates so that the fulfillment flows don’t run in the context of the external Customer Community Plus user. Reassign case ownership to an internal user or queue. For guidance, see **Lead or Case Ownership Changed Automatically in Salesforce**.

Leave these supporting flows unchanged after you clone and activate Get Request Type: Create Quote from Opportunity (SlsCncrgSvcProc\_\_ProcQuoteCreaFromOpp) and Create Opportunity from Case (SlsCncrgSvcProc\_\_CreaOppFromCase).