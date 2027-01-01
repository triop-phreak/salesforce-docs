---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce0520c14d7dda5c51ac40e45b9a7de96a97ece820239a0655a581661725fb15
title: Add Picklist Values for Loan Origination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_add_picklist_values_required_for_loan_origination.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_add_picklist_values_required_for_loan_origination.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bd9a9808e6407b320e92709d4d5b03ed659390264cd21638ac86d05fa5c7260
description: Configure the required picklist values so that your users can collect and store the related data of loan application accurately.
products:
  - Financial Services
release: "264"
---
# Add Picklist Values for Loan Origination

Configure the required picklist values so that your users can collect and store the related data of loan application accurately.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d259549e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e69 ">To activate picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e69 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard OR
                Financial Services Cloud Extension OR FSC Sales OR FSC Service OR FSC Sales and Service</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, go to Object Manager.
2. From the Object Management settings for each object and field that’s listed in this topic, click **Fields & Relationships**.
3. Make sure that each field contains the picklist values as shown in this table.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note You can configure the picklist values for these fields based on your business needs. However, using the values as recommended in this table ensures a smooth experience with the Digital Lending—India sample application. If you use different values, you must adjust the default sample application accordingly.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259549e142">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259549e145">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d259549e148">Picklist Values</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e142 ">Application Form</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Stage</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Initiated, Intake, In Progress, Submitted, In Review, Detailed Data Entry,
                  Underwriting, Approved, Operations, Book to Core, Rejected, On Hold</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d259549e142 ">Applicant</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Stage</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">In Review, Evaluation, Document Validation, Risk Assessment, Approved, On Hold,
                  Rejected</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Role</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Primary Applicant, Co-Applicant, Co-Signer, Guarantor</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d259549e142 ">Party Profile</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Stage</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Initiated, Identity Verification, Risk Screening, Document Validation, Risk
                  Assessment, Approval, Approved, Rejected, On Hold</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Primary Identification Type</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Driving License, Government ID, Aadhaar, Passport, Birth Certificate</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Taxpayer Identification Type</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Taxpayer Identification Number, SSN</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Resident Type</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Citizen, NRI, Non-citizen</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d259549e142 ">Party Income</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Income Type</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Salary, Commission, Fees, Rent</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Income Frequency</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">One Time, Yearly, Monthly, Weekly</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d259549e142 ">Party Identity Verification</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Status</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Initiated, In Progress, Completed</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Result</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Accepted, On Hold, Rejected</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d259549e142 ">Party Screening Summary</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Status</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Initiated, In Progress, Completed</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Screening Decision</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Accepted, Clear, On Hold, Rejected</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e142 ">Person Employment</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Employment Type</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Full-Time, Part-Time, Temporary, Contract, Self-Employed, Salaried</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e142 ">Application Form Product</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Loan Type</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Home Loan, Auto Loan Two Wheeler, Auto Loan Four Wheeler, Personal Loan</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e142 ">Product2</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Product Family</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Home Loan, Auto Loan Two Wheeler, Auto Loan Four Wheeler, Personal Loan</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e142 ">Application Form Evaluation</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Decision</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Approved, On Hold, Rejected, Submitted for Approval</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e142 ">Application Form Product Proposal</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Selected By</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Lender, Applicant, Applicant, and Lender</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e142 ">Document Checklist Item</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Status</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">New, Pending, OCR Done, Accepted, Rejected</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d259549e142 ">Payment Mandate</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Mandate Type</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Electronic, Offline</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Account Type</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Savings, Checkings</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Authorization Type</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Payment, Disbursement</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e142 ">Assessment</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Assessment Type</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Home Loan, Auto Loan Two Wheeler, Auto Loan Four Wheeler, Personal</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e142 ">Application Form Seller Item</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Type</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">New Home, Resale Home, Used Car, New Car</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e142 ">Application Form Product Proposal</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Type</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Pre-qualification, Final</td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e142 ">Party Profile Risk</td>

                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e145 ">Type</td>

                <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d259549e148 ">Initial, Final</td>

              </tr>
            </tbody>
          </table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note
    
    Make sure that the picklist values for Employment Type in Person Employment and Party Profile are the same.
    
    Make sure that the picklist values for Employment Industry in Person Employment and Party Profile are the same.
    
    Make sure that the picklist values for Loan Type in Application Form Product, Assessment Type in Assessment, and Product Family in Product2 are the same.
4. Save your changes.