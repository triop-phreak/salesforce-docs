---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b19bb3ef01e0823ea25717ab5f2a970d49c478c4f933d4773ab5d719a4bfae63
title: Submit an Insurance Proof Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_submit_an_insurance_proof_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_submit_an_insurance_proof_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96308f9063235c7d358c722794ec6db6b069f9f4261a2df3263dd11ede2dd17d
description: Customers can independently request ‌proof of insurance through self-service portals, or service reps can initiate the request for the customers.
products:
  - Financial Services
release: "264"
---
# Submit an Insurance Proof Request

Customers can independently request ‌proof of insurance through self-service portals, or service reps can initiate the request for the customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d294506e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d294506e46 ">To create
              profiles:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d294506e46 ">Manage Profiles and Permission Sets</td>
          </tr>
        </tbody>
      </table>

1. On the Account record page for the client, in the action launcher, click **Request Insurance Proof**.
    
    If you're a policyholder, log in to Community Portal, and in the action launcher, click **Request Insurance Proof**.
2. Select a policy, and click **Next**.
    
    To view the list of insurance policies associated with a particular insurance type, from Filter by Insurance Type, select the insurance type, and click **View Policies**.
3. Select an asset or participant, and click **Next**.
4. Review the insurance proof request summary, and click **Submit**.
    
    The insurance proof request is successfully submitted. A case is created and an email is sent with the case details.
    
    When a case is created, the request fulfillment automatically begins to process the request. When it's complete, an email with an attachment of the proof of insurance is sent to the policyholder. Also, the proof of insurance is attached to the case.
    
    If an email isn't received within 24 hours, the policyholder can call the customer care rep and request for the proof of insurance.