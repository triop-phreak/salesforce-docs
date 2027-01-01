---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dd3684d4894145526e5913900c5832109d22adffa1b54d0dbe827e8c97ac1e1
title: Clinical Vaccine Administration Capabilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/vaccine_clin_admin_cap.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.vaccine_clin_admin_cap.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1f2b741b0449d35bc7a8bd807b5a12fc0c72c87b15d3ab91c1db5b9ef7905db
description: Ensure training on vaccine administration. Manage community health, log and track administration of a vaccine, and analyze community-wide vaccine results monitoring.
products:
  - Salesforce Platform
release: "264"
---
# Clinical Vaccine Administration Capabilities

Ensure training on vaccine administration. Manage community health, log and track administration of a vaccine, and analyze community-wide vaccine results monitoring.

## PROVIDER VACCINATION EDUCATION

Ensure providers are informed of the latest protocols and clinical data related to the vaccine.

Variations

Departments of public health need the ability to publish the information while providers need the ability to search the information and know who has completed the training before working with the vaccine.

Technical Capability

Consider Salesforce Knowledge articles for publishing versions of guidelines on partner portals.

Consider Marketing Cloud Engagement for campaign management by public sector to providers.

Consider myTraihead for training vaccine administrators.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7855e83">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7855e86">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d7855e83 ">
                  <ul>
                    <li>Health Cloud</li>

                    <li>Service Cloud</li>

                    <li>Marketing Cloud Engagement</li>

                    <li>Enablement Sites (myTrailhead)</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d7855e86 ">
                  <ul>
                    <li>Knowledge</li>

                    <li>Email Studio or Audience Studio</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## CHECK-IN VERIFICATION

Ability to confirm the identity of the patient via multiple factors, capture any relevant payment or insurance information, and verify that the patient is entitled to receive the vaccine.

Verification that the patient is entitled to receive the vaccine is primarily a COVID-19 requirement. Certain population cohorts are prioritized to receive the vaccine first. Referral redemption refers to some proof that the person appearing for vaccination is entitled to receive it. Ensure your implementation is also available to consumers who may not have access to smart phones or the internet.

Technical Capability

Consider using a Mobile App or SMS System with QR or reference code for verification of entitlement for vaccination.

Consider Care Programs to define eligibility criteria or Care Program Cards to enroll patient cohorts and issue reference code.

Consider Member Data Model for insurance and payer management.

For more advanced verification processes, consider document automation.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7855e186">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7855e189">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d7855e186 ">
                  <ul>
                    <li>Health Cloud</li>

                    <li>Service Cloud</li>

                    <li>Mobile Connect</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d7855e189 ">
                  <ul>
                    <li>Care Program</li>

                    <li>Mobile SMS and Messaging</li>

                    <li>Custom</li>

                    <li>Member Data Model</li>

                    <li>Document Automation</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## PROTOCOL GUIDED VACCINATION

Ensure that the correct vaccine protocol is used or recorded against the vaccine administered to the patient.

A vaccine protocol specifies the number of doses or quantity administered based on manufacturers directions and recommendations from an authority such as the Centers for Disease Control (CDC) or the World Health Organization (WHO).

Technical Capability

Consider Health Cloud electronic health record (EHR) objects, EHR vaccination protocol, EHR immunization, and EHR condition.

Data Model might require an extension to correctly model the vaccine protocol and immunization relationship. Lightning Web Component may be required to provide a suitable user experience.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7855e289">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7855e292">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d7855e289 ">
                  <ul>
                    <li>Health Cloud</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d7855e292 ">
                  <ul>
                    <li>EHR Vaccination Protocol</li>

                    <li>Intelligent Sales</li>

                    <li>Custom</li>

                    <li>Flows</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## CONSENT MANAGEMENT

Consent to clinical treatment. Ability to confirm the identity of the patient from multiple factors, and the ability to capture, recapture, or verify patient medical consent for individuals or for underage individuals.

Technical Capability

Digital consent capture.

If more advanced verification processes are needed, consider document automation.

Identify if FDA CFR Part II is required.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7855e383">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7855e386">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d7855e383 ">
                  <ul>
                    <li>Health Cloud</li>

                    <li>Service Cloud</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d7855e386 ">
                  <ul>
                    <li>Digital Management</li>

                    <li>Document Management</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## CLINICAL ASSESSMENT

Ability to conduct a clinical assessment prior to the administration of the vaccine to capture relevant pre-screening protocols.

A patient with certain attributes such as pre-existing medical conditions might be excluded from receiving the vaccine on the day scheduled. For example, a patient experiencing flu-like symptoms when they appear for vaccination.

Technical Capability

Consider using clinical assessment response with flow.

Consider use of electronic health record (EHR) data model to capture conditions and allergy data.

Consider surveys with or without data mapping.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7855e477">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7855e480">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d7855e477 ">
                  <ul>
                    <li>Health Cloud</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d7855e480 ">
                  <ul>
                    <li>Assessments</li>

                    <li>Surveys</li>

                    <li>EHR Data Model</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## MANUFACTURE BATCH OR LOT RECORDING

Ability to record which vaccine batch or lot was administered to a patient.

Every vaccine has an associated batch or lot number and it might be allocated to thousands of vaccines. The accurate recording of the batch number is essential if circumstances arise where patients must be notified of an issue with a batch of vaccines.

Technical Capability

Use the standard field on the electronic health record (EHR) immunization for recording the batch number used for a patient.

Consider Intelligent Sales for inventory and stock management or consider using assets for managing vaccine stock and the associated vaccine batch or lot number.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7855e569">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7855e572">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d7855e569 ">
                  <ul>
                    <li>Health Cloud</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d7855e572 ">
                  <ul>
                    <li>Intelligent Sales for Health Cloud</li>

                    <li>Asset</li>

                    <li>EHR Data Model</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## VACCINE CLAIMS AND PAYMENT MANAGEMENT

Ability to submit claims for reimbursement and to understand dispositioning. Also, the ability to view claim statuses, processed details, and payments due, as well as to submit for reimbursement depending on the insurer.

Variations

Consumers and providers might require the ability to view status and processing details. Providers and pharmacies might require the ability to process either directly with a department of public health or insurer.

Technical Capability

Consider the Order object to record the financial transaction.

Custom objects might be required to manage reimbursement tracking.

Implementation is likely to require an integration where state reimbursement must be coordinated.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7855e669">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7855e672">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d7855e669 ">
                  <ul>
                    <li>Sales Cloud</li>

                    <li>Service Cloud</li>

                    <li>Health Cloud</li>

                    <li>MuleSoft</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d7855e672 ">
                  <ul>
                    <li>Custom</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

#### See Also

- [Vaccine Management Capabilities](https://help.salesforce.com/s/articleView?id=service.vaccine_mgt_capabilities.htm&release=264.0.0&type=5 "Vaccine management capabilities show you how Salesforce products and features are combined to expand your organization’s capabilities.")
- [Safety Cloud](https://help.salesforce.com/s/articleView?id=service.vaccine_mgt_overview.htm&release=264.0.0&type=5 "Safety Cloud helps organizations deliver safer in-person experiences for event staff, volunteers, and attendees.")
- [Vaccine Management Blueprint](https://help.salesforce.com/s/articleView?id=service.vaccine_mgt_blueprint.htm&release=264.0.0&type=5 "Get key product and industry information you can use to build vaccine management solutions.")
- [Vaccine Management Users](https://help.salesforce.com/s/articleView?id=service.vaccine_mgt_users.htm&release=264.0.0&type=5 "Depending on what role you play in vaccination, your needs are different.")