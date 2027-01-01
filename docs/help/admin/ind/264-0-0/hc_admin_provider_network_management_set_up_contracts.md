---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94c020942a6a1ffd456737bda66492e5dd5868616f83e00a515f8e8b2e28d74f
title: Set Up Salesforce Contracts in Provider Network Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_set_up_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_set_up_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e1d11f19954e65fab39d5ac4001b17423b596266fbf1baa84069df2eeb9f3c7
description: To use Salesforce Contracts with Provider Network Management, you must enable the Salesforce Contracts setting. Then, you must configure some general settings in your Salesforce org.
products:
  - Health
release: "264"
---
# Set Up Salesforce Contracts in Provider Network Management

To use Salesforce Contracts with Provider Network Management, you must enable the Salesforce Contracts setting. Then, you must configure some general settings in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise and Unlimited</strong> Editions of Health Cloud with the Health Cloud Provider Network Management Add On</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d193964e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193964e60 ">To enable Salesforce Contracts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193964e60 ">Health Cloud Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193964e60 ">To set up Salesforce Contracts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193964e60 ">CLM Admin User permission set</td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- Assign Omnistudio permissions to your users.
    
    See [Omnistudio for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_omnistudio.htm&release=264.0.0&type=5 "Use Omnistudio to create guided interactions and other rich user experiences without code. You can even create applications and workflows using data from Health Cloud and from external sources.")
- Set up Document Generation in Health Cloud.
    
    See [Document Generation in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_create_documents_with_document_generation.htm&release=264.0.0&type=5 "With Document Generation, you can generate intake forms, contracts, reports, non-disclosure agreements, and more.")

Once you’ve ensured that the prerequisites are met, you can begin setting up Salesforce Contracts in Provider Network Management.

1. Enable the Salesforce Contracts setting.
    1. From Setup, in the Quick Find box, enter Contract Lifecycle Management, and select **General Settings**.
    2. Enable **Salesforce Contracts**.
2. Assign the CLM Runtime User permission set to your users and the CLM Admin User permission set to the administrators.
3. Create a DocGen Template Library and Add users to it.
    
    See [Salesforce Help: Create and Add Users to Document Template Library](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_Create_and_Add_Users_to_Document_Template_Library.htm&language=en_US) .
4. Set a default record type for Contract.
    
    See [Salesforce Help: Set Default Contract Record Type for User Profiles](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_Set_Default_Contract_Record_Type_for_User_Profiles.htm&language=en_US)
5. Update the sharing setting for Omni objects.
    
    See [Salesforce Help: Update Sharing Settings for Omni Objects](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_Update_Sharing_Settings_for_Omni_Objects.htm&language=en_US).
6. Set up the contract approval workflow.
    
    See [Salesforce Help: Contract Approval Workflow](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_Contract_Approval_Workflow.htm&language=en_US).
7. Update the sharing settings for object state definitions.
    
    See [Salesforce Help: Update Sharing Settings for Object State Definition](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_Update_Sharing_Settings_for_Object_State_Definition.htm&language=en_US).
8. Configure document template filtering.
    
    See [Salesforce Help: Use Custom Document Template Filtering](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_Use_Custom_Document_Template_Filtering.htm&language=en_US).
9. Configure the security for file upload and download.
    
    See [Salesforce Help: Configure File Upload and Download Security](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_Configure_File_Upload_and_Download_Security.htm&language=en_US).
10. Integrate DocuSign with Salesforce Contracts.
    
    See [Salesforce Help: Integrate DocuSign with Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_Integrate_DocuSign_with_Salesforce_Contracts.htm&language=en_US).
11. Schedule a DocuSign job.
    
    See [Salesforce Help: Schedule a DocuSign Job to Poll for Document Signed Status](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_Schedule_a_DocuSign_Job_to_Poll_for_Document_Signed_Status.htm&language=en_US)
12. Configure state models, state transitions, and actions.
    
    See [Salesforce Help: State Models, State Transitions, and Actions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_state_models_transitions_and_actions.htm&language=en_US).
13. Create a document generation setting.
    1. From Setup, in the Quick Find box, enter document generation, and then select **Document Generation Settings**.
    2. Click **New**.
    3. Enter a label name, .
        
        For example, <DocGenSettings>
    4. Keep the default values for API Name, Preview Type, and Document Template Library Name.
    5. If the generation mechanism is server-side, select **Server-Side Docgen Enable** .
    6. To enable document generation batch process, select **Enable Batch Document Generation**.
    7. Click **Create**.

#### See Also

- [_Salesforce Help:_ Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_Salesforce_Contracts_Overview.htm&language=en_US)
- [_Salesforce Help:_ Install Steps for Salesforce Contracts Winter '23 and Later Releases](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_Post-Install_Steps_for_Salesforce_Contracts_Winter_23.htm&language=en_US)
- [_Salesforce Help:_ System Administration and Set Up for ​Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_System_Administration_for_Salesforce_Contracts.htm&language=en_US)