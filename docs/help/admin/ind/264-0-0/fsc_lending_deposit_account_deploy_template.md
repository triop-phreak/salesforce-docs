---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8811acad69334d908760b0ff17a58f2f253ae6729f1bbc84dc4ba3545875d72d
title: Deploy the Retail Deposit Account Discovery Framework Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_deposit_account_deploy_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_deposit_account_deploy_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d56828e2072a6428955c4db887f004d107ece0129b084420f93576fd3496dd3b
description: Deploy the pre-built template to set up a standardized, multi-step flow for applicant data collection, deposit validation, and disclosure consent. Customize the intake steps to fit your product requirements and activate the components to start onboarding applicants.
products:
  - Financial Services
release: "264"
---
# Deploy the Retail Deposit Account Discovery Framework Template

Deploy the pre-built template to set up a standardized, multi-step flow for applicant data collection, deposit validation, and disclosure consent. Customize the intake steps to fit your product requirements and activate the components to start onboarding applicants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d339338e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d339338e71 ">To deploy Discovery Framework sample templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d339338e71 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Industries Assessment permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Discovery Framework, and then select **Discovery Framework Sample Templates**.
2. To see a list of the assessment questions, Omniscripts, Omnistudio Data Mappers, and Integration Procedures included in the template, for **Deposit Account**, click **View Details**.
3. For the Deposit Account template, click **Deploy**.
    
    To check the progress, go to the Deployment Status page in Setup.

After deployment is complete, activate the Deposit Account artifacts deployed by using the Discovery Framework sample template before by using them for applicant onboarding. The intake process creates assessments for primary applicants and co-applicants and captures information in records, such as Party Profile, Applicant, and Application Form.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The Discovery Framework Omniscript stores some fields as assessment question responses. You can manually map these responses to custom fields.