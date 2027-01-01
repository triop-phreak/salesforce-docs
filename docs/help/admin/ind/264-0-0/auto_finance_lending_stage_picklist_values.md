---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a0c0f11fa1e1a2e9e15fc542953f64afe8cf27b51eb8f92fcd868a992703331
title: Set Up Application Stage Values for Vehicle and Asset Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_stage_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_stage_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e372a2a64beefb21bbb10373c79a0fb27a8148d44f27df369a2276c16121038
description: Create picklist values for the Stage field on Application Form and Application Form Product objects. Also, create picklist values for the Applicant Visible Status and Partner Visible Status fields on the Application Form Product object. These field values help you use Stage Management and Compliant Data Sharing for vehicle and asset lending applications.
products:
  - Automotive
release: "264"
---
# Set Up Application Stage Values for Vehicle and Asset Lending

Create picklist values for the Stage field on Application Form and Application Form Product objects. Also, create picklist values for the Applicant Visible Status and Partner Visible Status fields on the Application Form Product object. These field values help you use Stage Management and Compliant Data Sharing for vehicle and asset lending applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40672e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40672e63 ">To edit fields and picklists values for objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40672e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Verify that these picklist values are available for the Stage field on Application Form.
    1. From Setup, go to Object Manager.a
    2. Search for and select **Application Form**.
    3. Go to the Fields & Relationships tab.
    4. Click the **Stage** field.
    5. In the Stage Picklist Values section, make sure these values are active.
        
        Initiated, In Progress, On Hold, Rejected, Approved, Intake, Submitted, In Review, Decision, Closing, Book to Core.
    6. Save your changes.
2. Verify that these picklist values are available for the Stage field on Application Form Product.
    1. In Object Manager, search for and select **Application Form Product**.
    2. Go to the Fields & Relationships tab.
    3. Click the **Stage** field.
    4. In the Stage Picklist Values section, make sure these values are active.
        
        Intake, Submitted, In Review, Need More Info, Underwriter Approved, Customer Approved, Auto Approved, Customer Rejected, Underwriter Rejected, Auto Rejected, Contract Generation, Awaiting Signature, Signature Complete, Contract in Review, Book to Core.
    5. Save your changes.
3. Verify that these picklist values are available for the Applicant Visible Status field on Application Form Product.
    1. In Object Manager, find and select **Application Form Product**.
    2. Go to the Fields & Relationships tab.
    3. Click the **Applicant Visible Status** field.
    4. In the Applicant Visible Status Picklist Values section, make sure these values are active.
        
        Application, Document Upload, Submitted, In Review, Need More Info, Approved, Rejected, Contract Generation, Awaiting Signature, Signature Complete, Loan Booked, Lender Approved, Lender Rejected, Contract in review, Submitted for review.
    5. Save your changes.
4. Verify that these picklist values are available for the Partner Visible Status field on Application Form Product.
    1. In Object Manager, find and select **Application Form Product**.
    2. Go to the Fields & Relationships tab.
    3. Click the **Partner Visible Status** field.
    4. In the Partner Visible Status Picklist Values section, make sure these values are active.
        
        Lender Approved, Lender Rejected, Awaiting Signature, Loan Booked, Contract Generation, Contract in Review, Approved, Rejected, Submitted for Review, Need More Info, Signature Complete.
    5. Save your changes.