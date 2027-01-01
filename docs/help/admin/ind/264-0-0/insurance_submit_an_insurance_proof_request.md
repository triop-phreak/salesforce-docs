---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86ac54564e77475c188af4e230fbc677dbcc7907c674b6c37fe5499fc73ab004
title: Submit an Insurance Proof Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_submit_an_insurance_proof_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_submit_an_insurance_proof_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b36d047c57d82097cc0d0457fb17aa9f1a6f8f19a8c94864ce12f69cdebfc4a2
description: Customers can independently request ‌proof of insurance through self-service portals, or service agents can initiate the request for them.
products:
  - Insurance
release: "264"
---
# Submit an Insurance Proof Request

Customers can independently request ‌proof of insurance through self-service portals, or service agents can initiate the request for them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>REQUIRED EDITIONS</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and <strong class="uicontrol">Unlimited</strong> editions where Financial Services Cloud license is enabled with FSC Insurance add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
              <strong>USER PERMISSIONS NEEDED</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To create profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. On the Person Account record page for the client, in the action launcher, click **Request Insurance Proof**.
    
    If you're a policyholder, log in to Community Portal, and in the action launcher, click **Request Insurance Proof**.
2. Select a policy, and click **Next**.
    
    To view the list of insurance policies associated with a particular insurance type, select the insurance type from the Filter by Insurance Type dropdown, and click **View Policies**.
3. Select an asset or participant, and click **Next**.
4. Review the insurance proof request summary, and click **Submit**.
    
    The insurance proof request is successfully submitted. A case is created and an email is sent with the case details.
    
    When a case is created, the request fulfillment automatically begins to process the request. When it's complete, an email with an attachment of the Proof of Insurance is sent to the policyholder. Also, the Proof Of Insurance is attached to the case.
    
    If an email is not received within 24 hours, the policyholder can call the customer care agent and request for proof of insurance.