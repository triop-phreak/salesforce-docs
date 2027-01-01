---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dacfd68a745915c49602e7971ac8f9e9fc55e21c95c36a951b78c90876f3ce9b
title: Flows to Automate Workflows in Digital Lending—India
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_flows_automate_workflows_digital_lending_india.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_flows_automate_workflows_digital_lending_india.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c89a1b43ca8f8c30a442c2da55f5b2b72157f1befdaa1bd575e65ff081df4a09
description: When you enable Digital Lending—India, you get access to certain prebuilt flows that you can configure to automate the workflows in a loan origination process. Activate the record-triggered flows before you use them.
products:
  - Financial Services
release: "264"
---
# Flows to Automate Workflows in Digital Lending—India

When you enable Digital Lending—India, you get access to certain prebuilt flows that you can configure to automate the workflows in a loan origination process. Activate the record-triggered flows before you use them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

The flows listed in the table are provided to automate the workflows in Digital Lending—India.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71481e79">Flow Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71481e82">Flow API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71481e85">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71481e88">Invocation Source</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71481e91">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e79 ">Digital Lending—India: Create Application Form from Lead</td>

            <td data-label="Flow API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e82 ">CreateApplnFormFromLead</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e85 ">
              <p>This record-triggered flow creates an application form when a lead is converted.</p>
              <p style="margin-bottom:0;">The lead, account, and opportunity are referenced in the created application form.</p>
            </td>

            <td data-label="Invocation Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e88 ">On conversion of a lead</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e91 ">Inactive</td>

          </tr>

          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e79 ">Digital Lending–India: Assess Party Profile Risk Category</td>

            <td data-label="Flow API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e82 ">AssessPtyPrflRiskCatg</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e85 ">
              <p>This autolaunched flow assesses and stores the risk category of the party profile record
                that’s associated with an applicant and creates a party profile risk record.</p>
              <p style="margin-bottom:0;">You must enable Stage Management to run this flow.</p>
            </td>

            <td data-label="Invocation Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e88 ">From Stage Management when an applicant record moves to the Risk Assessment
              stage</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e91 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e79 ">Digital Lending—India: Submit Party Profile Approval</td>

            <td data-label="Flow API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e82 ">SubmitPartyProfileAppvl</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e85 ">
              <p>This autolaunched flow calls an action to submit the party profile record to the approval
                process.</p>
              <p style="margin-bottom:0;">You must enable Stage Management to run this flow.</p>
            </td>

            <td data-label="Invocation Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e88 ">From Stage Management when the party profile record moves to the Approval
              stage</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e91 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e79 ">Digital Lending-India: Perform Application Form Post-Evaluation Actions</td>

            <td data-label="Flow API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e82 ">ProcApplnFormOnbrdApplnt</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e85 ">
              <p>When the stage of an application form record is marked as Approved, this autolaunched
                flow updates the associated account type to Customer and the associated opportunity stage
                to Closed Won. It then calls an action to run a callout to the core banking system by using
                an integration definition, and then creates a party financial asset record for the
                applicant corresponding to the Application Form Seller Item.</p>
              <p style="margin-bottom:0;">You must enable Stage Management to run this flow.</p>
            </td>

            <td data-label="Invocation Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e88 ">From Stage Management when the application form record moves to the Book to Core
              stage</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e91 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e79 ">Digital Lending - India: Update Account and Opportunity Records</td>

            <td data-label="Flow API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e82 ">UpdtAccountAndOppRecords</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e85 ">This autolaunched flow verifies if an application form is complete and updates the
              Account record with the applicant's details and changes the stage of the opportunity record
              to Closed Won.</td>

            <td data-label="Invocation Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e88 ">Digital Lending-India: Perform Application Form Post-Evaluation Actions autolaunched
              flow</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e91 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Flow Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e79 ">Create Process Exception</td>

            <td data-label="Flow API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e82 ">CreateProcessException</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e85 ">Creates a process exception record to process the errors that occur during flow
              execution.</td>

            <td data-label="Invocation Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e88 ">When errors occur during a flow execution</td>

            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d71481e91 ">Active</td>

          </tr>
        </tbody>
      </table>