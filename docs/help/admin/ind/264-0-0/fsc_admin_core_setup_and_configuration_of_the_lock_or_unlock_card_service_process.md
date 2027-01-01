---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46eccc5d9f68a05dbe77fb3a17f66a470b951db36900c3551540d45737ab08eb
title: Setup and Configuration of the Lock or Unlock Card Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_setup_and_configuration_of_the_lock_or_unlock_card_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_setup_and_configuration_of_the_lock_or_unlock_card_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 675fa5c7228147f7028b114592bea6ab0c1f756f227411229434c17bddbe0944
description: Give your service reps an easy-to-follow process to help customers lock or unlock their cards, by enabling the Lock or Unlock Card service process through Service Process Studio.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of the Lock or Unlock Card Service Process

Give your service reps an easy-to-follow process to help customers lock or unlock their cards, by enabling the Lock or Unlock Card service process through Service Process Studio.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where <span>Financial Services Cloud</span> is enabled</td></tr></tbody></table>

Here are the artifacts and components used for this process.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d209825e53">TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d209825e55">NAME</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d209825e57">WHAT IT DOES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e53 ">API Endpoints</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e55 ">
              <p><strong class="uicontrol">To Retrieve Card
                  Status:</strong></p>
              <p>/CreditCard/{creditCardId}/IssuedDevice/{issuedDeviceId}/Retrieve</p>
              <p>/CurrentAccount/{currentaccountId}/IssuedDevice/{issueddeviceId}/Retrieve</p>
              <p>/SavingsAccount/{savingsaccountId}/IssuedDevice/{issueddeviceId}/Retrieve</p>
              <p><strong class="uicontrol">
                  To Update
                  Card:</strong></p>
              <p>/CreditCard/{creditCardId}/IssuedDevice/{issuedDeviceId}/Update</p>
              <p>/CurrentAccount/{currentaccountId}/IssuedDevice/{issueddeviceId}/Update</p>
              <p>/SavingsAccount/{savingsaccountId}/IssuedDevice/{issueddeviceId}/Update</p>
              <p><strong class="uicontrol">To
                  Retrieve Card
                  Limits:</strong></p>
              <p>/CreditCard/{creditCardId}/Retrieve</p>
              <p>/CurrentAccount/{currentaccountId}/Retrieve</p>
              <p style="margin-bottom:0;">/SavingsAccount/{savingsaccountId}/Retrieve</p>
            </td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e57 ">Triggers the fulfillment flow to process the request in MuleSoft (or other
              middleware).</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d209825e53 ">Integration Definitions</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e55 ">FSCRtl_LockUnlockCard</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d209825e57 ">Calls the API to submit a client’s request in the card management
              system.</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e55 ">FSCRtl_FetchCardLimits</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e55 ">FSCRtl_FetchCardControls</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d209825e53 ">Apex</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e55 ">fscserviceprocess.FSCRtlLkUnlckCardIntegPrvd</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d209825e57 ">Implements the business logic required for service process
              integration.</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e55 ">fscserviceprocess.FSCRtlFetchCardLimits</td>
          </tr>
          <tr class="">
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e55 ">fscserviceprocess.FSCRtlFetchCardControls</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e53 ">Omniscript</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e55 ">FSCRtl/LockUnlockCard</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e57 ">Gives a guided path for completing the request intake process.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e53 ">Flow Orchestrator Work Guide</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e55 ">Process Lock or Unlock Card</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e57 ">Orchestrates the request processing flow, triggered by a record update, and takes
              action based on the outcome.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e53 ">Service Process Template</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e55 ">Lock Unlock Card</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e57 ">Creates a unique version of the service process from a predefined template.</td>
          </tr>
          <tr class="">
            <td data-label="TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e53 ">Action Launcher Deployment</td>
            <td data-label="NAME" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e55 ">/FSCRtl/LockUnlockCard/Multi-Language</td>
            <td data-label="WHAT IT DOES" class="slds-cell-wrap" style="vertical-align:top;" headers="d209825e57 ">Adds an Omniscript to the action launcher component.</td>
          </tr>
        </tbody>
      </table>

- **[Assign Permissions for the Lock or Unlock Card Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_assign_permissions_for_the_lock_or_unlock_card_service_process.htm&release=264.0.0&type=5)**  
    To use the Lock or Unlock Card service process, assign the relevant permissions to your users.
- **[Set Up MuleSoft Integration and Create a Named Credential for the Lock or Unlock Card Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_connect_to_mulesoft_and_create_a_named_credential_for_the_lock_or_unlock_card_service_process.htm&release=264.0.0&type=5)**  
    Enable MuleSoft Integration to connect your external banking system to Salesforce and create a named credential for the Lock or Unlock Card service process. Securely retrieve real-time financial account information from your external card management system.
- **[Create Integration Definitions for the Lock or Unlock Card Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_integration_definitions_for_the_lock_or_unlock_card_service_process.htm&release=264.0.0&type=5)**  
    The Lock or Unlock Card service process uses the fscserviceprocess.FSCRtlLkUnlckCardIntegPrvd, fscserviceprocess.FSCRtlFetchCardLimits, and fscserviceprocess.FSCRtlFetchCardControls integration definitions. The service process calls the API to submit the client’s Lock or Unlock Card request to the card management system. You can use these integration definitions, or create your own.
- **[Clone the Omniscript for the Lock or Unlock Card Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_omniscript_for_the_lock_or_unlock_card_service_process.htm&release=264.0.0&type=5)**  
    Give your users a guided path for completing the request intake process in the Lock or Unlock Card service process. Use the Omniscript as is, or customize it to meet your business needs.
- **[Clone the Lock or Unlock Card Salesforce Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_clone_and_activate_the_lock_or_unlock_card_salesforce_flow.htm&release=264.0.0&type=5)**  
    Show your users the step-by-step instructions to submit a Lock or Unlock Card request for a client. Customize the flow to meet your business needs.
- **[Incorporate Your Company Logo in Lock or Unlock Card Service Process Communications](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_incorporate_your_company_logo_in_lock_or_unlock_card_service_process_communications.htm&release=264.0.0&type=5)**  
    Use your company logo in an email template and use the template with the Lock or Unlock Card service process for customer interactions.
- **[Create a Lock or Unlock Card Service Process from a Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_lock_or_unlock_card_service_process_from_a_template.htm&release=264.0.0&type=5)**  
    Create a unique version of the Lock or Unlock Card service process to provide a personalized and seamless experience for your users.
- **[Add Data Attributes for the Lock or Unlock Card Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_lock_or_unlock_card_service_process.htm&release=264.0.0&type=5)**  
    Create data attributes to store the information that a customer provides. The Lock or Unlock Card service process has predefined data attributes. Create more data attributes based on your business needs.
- **[Create a Lock or Unlock Card Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_a_lock_or_unlock_card_action.htm&release=264.0.0&type=5)**  
    Create an Action Launcher deployment that uses the service process template to give your users quick access to the Lock or Unlock Card Omniscript. If you already have an action launcher deployment, add the Lock or Unlock Card Omniscript to it.
- **[Add the Lock or Unlock Card Action to the Account Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_lock_or_unlock_card_action_to_the_account_page.htm&release=264.0.0&type=5)**  
    To give your users quick access to the Lock or Unlock Card Omniscript, add the Lock or Unlock Card action launcher component to the account page layout.
- **[Add the Lock or Unlock Card Action to the Card Record Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_the_lock_or_unlock_card_action_to_the_card_record_page.htm&release=264.0.0&type=5)**  
    Give your users quick access to the Lock or Unlock Card Omniscript to ensure they manage their card security easily and swiftly.
- **[Configure State and Country or Territory Picklists for Lock or Unlock Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_configure_state_and_country_territory_picklists_lock_or_unlock_card.htm&release=264.0.0&type=5)**  
    Standard or custom address fields use picklists for the State and Country address fields. Before you enable standard or custom address fields, configure the State and Country/Territory picklists. Configuring picklists ensures continuity and data integrity with the existing state, country, and territory data and customizations.