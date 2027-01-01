---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 148a9325d4d1bffd9fe1e55521aafbc7e8da7472713ba445c19b82790f2e1682
title: Deploy the Business Deposit Account Discovery Framework Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_business_deposit_account_deploy_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_business_deposit_account_deploy_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40884e55bfdb164e945bbfa25d3c61b724e6c0cb26c9a650b65eeb609b7aec78
description: Deploy the pre-built template to set up a standardized, multi-step flow for business and related-party data collection, deposit validation, and disclosure consent. Customize the intake steps to fit your product requirements and activate the components to start onboarding business applicants.
products:
  - Financial Services
release: "264"
---
# Deploy the Business Deposit Account Discovery Framework Template

Deploy the pre-built template to set up a standardized, multi-step flow for business and related-party data collection, deposit validation, and disclosure consent. Customize the intake steps to fit your product requirements and activate the components to start onboarding business applicants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Lightning Experience</strong></p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
                Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d125172e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125172e71 ">To deploy Discovery Framework sample templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125172e71 ">
              <p>Customize Application </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Industries Assessment permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Discovery Framework, and then select **Discovery Framework Sample Templates**.
2. To see a list of the assessment questions, Omniscripts, OmniStudio Data Mappers, and Integration Procedures included in the template, for **B2B Deposit Account**, click **View Details**.
3. For the B2B Deposit Account template, click **Deploy**.
    
    To check the progress, go to the Deployment Status page in Setup.

After deployment is complete, activate the B2B Deposit Account artifacts deployed by the Discovery Framework sample template before by using them for applicant onboarding. The intake process creates assessments for the business entity and its related parties and captures information in records, such as Party Profile, Applicant, and Application Form.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The Discovery Framework Omniscript stores some fields as assessment question responses. You can manually map these responses to custom fields.