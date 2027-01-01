---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18ea76a496588d85a30d69ab0e9df03cb9ce3af7d72cd3d36c1c6d54f20c7dc1
title: Set Up an Approval Process for Party Profile and Application Form Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_india_set_up_approval_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_india_set_up_approval_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a2ee8be5c216d597e873a435f73171e42cc327770cdd351f556969d3edd48a2
description: To automate the review of the party profile and application form records that were created for onboarding the loan applicants, create approval processes. Use the approval processes to specify the sequence of steps that are necessary to approve a record.
products:
  - Financial Services
release: "264"
---
# Set Up an Approval Process for Party Profile and Application Form Records

To automate the review of the party profile and application form records that were created for onboarding the loan applicants, create approval processes. Use the approval processes to specify the sequence of steps that are necessary to approve a record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d322719e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d322719e72 ">To create an approval process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d322719e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

An approval process specifies each step of approval, including from whom to request approval and what to do at each stage of the process.

A party profile record represents the information about the profile of the applicant that you’re onboarding.

1. In Setup, find, and select **Approval Processes**.
2. In Manage Approval Processes For, select **Party Profile**.
3. Click **Create New Approval Process**, and then select **Use Standard Setup Wizard.**
4. Enter Approve\_Party\_Profile as the name for the approval process.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If you enter a different name, make sure to update the references to the approval process in the flow with the Digital Lending—India: Submit Party Profile Approval label. The flow calls an action that submits the party profile record to the approval process.
5. If only certain types of records should enter this approval processTo restrict the aproval process to certin types of records, enter the criteria and click **Next**.
6. Select the field to be used for automated approval routing.
7. Under Record Editability Properties, select **Administrators ONLY can edit records during the approval process.**
8. Click **Next**.
9. If you created an email template, select the email template that’s used to notify approvers that an approval request is assigned to them.
10. Select the fields that you want to show on the Approval page layout.
    1. From Available Fields, move the fields for the Party Profile object to Selected Fields.
        
        For example, you can select Party Profile Name, Owner Name, Created Date as the fields to be shown on the Approval page layout.
    2. Select **Display approval history information in addition to the fields selected above**.
    3. Under Security Settings, select **Allow approvers to access the approval page only from within the Salesforce application. (Recommended).**
11. Specify the users who can submit the initial request for approval.
    
    For example, you can select Party Profile Owner as the Allowed Submitter.
12. Save your changes.
13. Similarly, create another approval process to automate the review of application form records.

- **[Add an Approval Step to the Approval Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_add_approval_step_to_approval_process.htm&release=264.0.0&type=5)**  
    Add an approval step to determine the records that can advance to that step and the approver, and to determine whether an approver’s delegate can respond to the requests.
- **[Add Field Updates to the Approval Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_add_field_updates_to_approval_process.htm&release=264.0.0&type=5)**  
    Field updates change the selected field after the approval process is complete. You can add field updates for final approval actions and final rejection actions.
- **[Activate the Approval Process to Approve Party Profile and Application Form Records](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_approval_process_to_approve_party_profile_and_application_form_records.htm&release=264.0.0&type=5)**  
    After you set up the approval process, make sure that you activate the approval process.
- **[Create and Configure a Queue for Digital Lending—India](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_queues.htm&release=264.0.0&type=5)**  
    Create a queue for the application form and party profile records, and the set of users who can retrieve these records from the queue.
- **[Create Routing Rules for a Queue](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_configure_routing_rules.htm&release=264.0.0&type=5)**  
    Set up rules to direct application form records in a queue to underwriters based on their skill level and the type of loan that’s being applied for. This way, you can make sure that the most qualified underwriter must have evaluated each application .

#### See Also

- [Approval Processes](https://help.salesforce.com/s/articleView?id=platform.what_are_approvals.htm&type=5&language=en_US)