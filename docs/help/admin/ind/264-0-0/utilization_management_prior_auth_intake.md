---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e312771c0aa676fd733b3e74360bb58b1bb7c75a68b9816e59275ab87a0d52e
title: Create and Submit Authorization Requests for Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/utilization_management_prior_auth_intake.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.utilization_management_prior_auth_intake.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5171f38393ba3cbf014b4995e94580be295134e45dd3ba569cd716033bbecd8
description: As an intake coordinator, you often create and review care requests for need assessment. With information coming in from various sources—member plan details, provider information, care request details, and more—there’s increased chances of administrative errors.
products:
  - Health
release: "264"
---
# Create and Submit Authorization Requests for Review

As an intake coordinator, you often create and review care requests for need assessment. With information coming in from various sources—member plan details, provider information, care request details, and more—there’s increased chances of administrative errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

The Authorization Intake process helps you save time and cut down on errors. You can create an authorization request of type Inpatient, Outpatient, or Concurrent review. Depending on the request type, the request creation process varies.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d128082e61">New Request (Inpatient or Outpatient)</th>
          <th class="slds-cell-wrap" scope="col" id="d128082e64">Concurrent Review for an Existing Request</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="New Request (Inpatient or Outpatient)" headers="d128082e61">
            <ol>
              <li>Create requests from the Utilization Management for Payers app</li>

              <li>Check member eligibility and assess the need of service
                requested</li>

              <li>Add information related to the request, including diagnosis and
                service codes</li>

              <li>Update provider details</li>

              <li>Add supporting documents</li>

              <li>Review request</li>

            </ol>
          </td>
          <td class="slds-cell-wrap" data-label="Concurrent Review for an Existing Request" headers="d128082e64">
            <ol>
              <li>Create concurrent reviews from the Utilization Management for Payers
                app or the Case record page of the linked request</li>

              <li>Link to an existing request if you started the concurrent review
                from the app’s home page</li>

              <li>Add information related to the request, including diagnosis codes
                and update service code details</li>

              <li>Add supporting documents</li>

              <li>Review request </li>

            </ol>
          </td>
        </tr>
      </tbody></table>

1. **[Select an Authorization Request Type](https://help.salesforce.com/s/articleView?id=ind.utilization_management_prior_auth_request_type.htm&release=264.0.0&type=5)**  
    Select either inpatient or outpatient for a new request, or concurrent review for an existing request.
2. **[Run an Eligibility Check for Your Care Request](https://help.salesforce.com/s/articleView?id=ind.utilization_management_prior_auth_eligilibity_check.htm&release=264.0.0&type=5)**  
    Verify members’ benefits coverage and check which care request services require an authorization.
3. **[Link a Concurrent Review to an Existing Request](https://help.salesforce.com/s/articleView?id=ind.utilization_management_prior_auth_link_request.htm&release=264.0.0&type=5)**  
    Ensure members continue to get timely and cost-effective care by performing concurrent reviews for an existing request during the course of a member’s treatment.
4. **[Add Care Request Details to the Authorization Request](https://help.salesforce.com/s/articleView?id=ind.utilization_management_prior_auth_request_details.htm&release=264.0.0&type=5)**  
    Authorizations require that you add details about the requested service. The details you enter depend on whether the care request is new or existing, and inpatient or outpatient.
5. **[Add Provider Details to the Authorization Request](https://help.salesforce.com/s/articleView?id=ind.utilization_management_prior_auth_provider_details.htm&release=264.0.0&type=5)**  
    Enter information about the requesting provider, servicing provider, and the servicing facility where the service will occur. You can automatically see if the provider is inside or outside the payer network.
6. **[Upload Supporting Documents for the Authorization Request](https://help.salesforce.com/s/articleView?id=ind.utilization_management_prior_auth_upload_documents.htm&release=264.0.0&type=5)**  
    Authorization requests often require supporting clinical documents. In the Authorization Intake process, the Upload Clinical Documents window provides a checklist of required documents.
7. **[Review the Authorization Request](https://help.salesforce.com/s/articleView?id=ind.utilization_management_prior_auth_review_requests.htm&release=264.0.0&type=5)**  
    Before submitting an authorization request, you see an overview where you can override the document status and add notes or observations.