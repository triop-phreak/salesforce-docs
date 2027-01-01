---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 619779de6cf6236684b88a7230057ea2a01b25b4f887271bf45611bcd5ed5a16
title: Define a Contract Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_define_a_contract_approval_process_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_define_a_contract_approval_process_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae93fe1d8965afc62392b9d66053551db74f9dad585789c6bbcf8ecb6abf7b8b
description: Create a contract approval process that integrates with your contract state model. The approval process controls what happens to the contract status when a contract is approved, rejected, or recalled.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Define a Contract Approval Process

Create a contract approval process that integrates with your contract state model. The approval process controls what happens to the contract status when a contract is approved, rejected, or recalled.

Before you begin, verify that these prerequisites are in place:

- Permission Set License: Contract Lifecycle Management User
- Permission Sets: CLM Admin User and CLM Runtime User
- [Update sharing setting for Object State Definition](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_update_sharing_settings_for_object_state_definition.htm&release=264.0.0&type=5 "To make the Object State Definition records created by a user, accessible to all the users within an org, you need to update the sharing settings.").

This procedure walks you through the minimum configuration to enable a contract approval process using the Standard Setup Wizard. You can refine the settings later to match your business requirements.

1. From Setup, in the Quick Find box, enter Approval Processes.
2. Click **Approval Processes**.
3. In the **Manage Approval Processes For** dropdown, select **Contract**.
4. Click **Create New Approval Process**, and then click **Use Standard Setup Wizard**.
5. In Step 1 (Enter Name and Description), enter a process name, unique name, and description for the approval process.
    
    Use a descriptive name that identifies the contract type or scenario, such as "Contract Review and Approval".
6. Click **Next**.
7. In Step 2 (Specify Entry Criteria), accept the defaults and click **Next**.
    
    Entry criteria determine which contracts can be submitted for approval. Leaving the criteria blank allows any contract to be submitted. You can add filter conditions later if you want to restrict approvals to specific contracts, such as those above a certain value or in a particular state.
8. In Step 3 (Specify Approver Field and Record Editability Properties), select **Administrators ONLY can edit records during the approval process** and click **Next**.
    
    This setting prevents non-admin users from modifying the contract while it's awaiting approval.
9. In Step 4 (Select Notification Templates), accept the defaults and click **Next**.
    
    Notification templates control the emails sent to approvers and submitters. Skipping this step uses Salesforce default notifications. You can assign custom email templates later.
10. In Step 5 (Select Fields to Display on Approval Page Layout), configure the approval page:
    1. Add **Contract Number** and **Contract Owner** to the Selected Fields list.
    2. Select **Display approval history information in addition to the fields selected above**.
    3. Select **Allow approvers to access the approval page only from within the Salesforce application. (Recommended)**.
    4. Click **Next**.
11. In Step 6 (Specify Initial Submitters), configure who can submit contracts for approval:
    1. In the Search dropdown, select **Owner**.
    2. Add **Contract Owner** to the Allowed Submitters list.
    3. Select **Add the Submit for Approval button and Approval History related list to all Contract page layouts**.
    4. Select **Allow submitters to recall approval requests**.
    5. Save your changes.
    6. Select **I'll do this later. Take me back to the listing of all approval processes for this object** and click **Go**.