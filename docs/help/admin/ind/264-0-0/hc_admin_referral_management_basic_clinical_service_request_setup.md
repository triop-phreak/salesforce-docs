---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ffcc56e0634e4175631d355afced9c498dd00eb67f1d8200f21c43f757ab16a
title: Basic Clinical Service Request Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_basic_clinical_service_request_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_basic_clinical_service_request_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f437dd048db734a8e6ad2eccb377874800eac685a57c893a2bb8237b6e8ab9f0
description: To support common management tasks for clinical service requests (also known as referrals), configure the clinical service request page layout, configure flows, and set up paths and actionable lists.
products:
  - Health
release: "264"
---
# Basic Clinical Service Request Setup

To support common management tasks for clinical service requests (also known as referrals), configure the clinical service request page layout, configure flows, and set up paths and actionable lists.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d218515e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d218515e68 ">To configure and enable features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d218515e68 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Referral Management Settings**
2. Complete the steps listed for Basic Clinical Service Requests Setup on the Referral Management tab.
    
    The guided setup links back to this section for additional details to help you complete certain steps.

- **[Set Up Referral Management Guest User Access](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_guest_user_access.htm&release=264.0.0&type=5)**  
    Reduce incoming fax volume and delays in patient care by digitizing your referral process with an online experience for guest users. Get a guest referral website up and running quickly by customizing a prebuilt sample that guides users through creating a referral and uploading related documents.
- **[Set Up Document AI for Health Referral Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_document_ai_health_setup.htm&release=264.0.0&type=5)**  
    Use AI to extract information about incoming external clinical service faxes. Automate the process to minimize the workload for referral intake coordinators.
- **[Configure the Create Case and Update Clinical Service Request Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_case_creation_flow.htm&release=264.0.0&type=5)**  
    To support the Create Case and Update Clinical Service Request flow, create picklist values used in the flow.
- **[Configure the Use BRE Rules to Update CSR Status Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_configure_use_bre_flow.htm&release=264.0.0&type=5)**  
    Automate clinical service request updates by configuring a flow that evaluates business rules against patient referral data. This setup eliminates manual status changes by using a prebuilt decision table and expression set to process work types and insurance details.
- **[Configure the Verify Patient Eligibility and Benefits Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_ebv_prior_auth_flow.htm&release=264.0.0&type=5)**  
    To support the Verify Patient Eligibility and Benefits flow, create an Experience Cloud site for prior authorization necessity verification via Infinitus, and then deploy a MuleSoft app and configure a named credential.
- **[Set Up Predictive Scoring for Referral Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_setup.htm&release=264.0.0&type=5)**  
    Prioritize incoming clinical service requests by using a score that Data 360 calculates and writes back to Health Cloud. To support predictive scoring for referral management, install the Health Cloud Scoring data kit, verify data in the referral management data model objects (DMOs), and then configure write-back from Data Cloud to the Clinical Service Request object.
- **[Configure Patient and Provider Outreach Email and SMS Templates](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_configure_patient_provider_outreach_template.htm&release=264.0.0&type=5)**  
    Use Outreach to create and launch a referral management campaign directly from a homepage.
- **[Configure the Referral Management: Automate Clinical Service Request Review Orchestration Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_configure_csr_flow_orchestration.htm&release=264.0.0&type=5)**  
    To complete the basic setup to support clinical service requests, verify a few details and then activate the Referral Management: Automate Clinical Service Request Review orchestration flow.