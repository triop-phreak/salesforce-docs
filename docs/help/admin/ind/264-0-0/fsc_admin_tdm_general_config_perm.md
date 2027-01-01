---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e08a6f935061fd96e82d548bce006da9706e7d740a61d74e7bc96cf738b9497c
title: General Configuration and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tdm_general_config_perm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_general_config_perm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 818b6a2002b12cad1d8653d4851c0997cbe15b8f501c3fd0b0e27bca428402a9
description: To prepare your Salesforce instance for dispute operations, assign the necessary permission sets and activate external credentials. To retrieve data from the core banking system, connect to MuleSoft and create an integration definition. To define the process for your entire dispute workflow, create and activate the service process definition.
products:
  - Financial Services
release: "264"
---
# General Configuration and Permissions

To prepare your Salesforce instance for dispute operations, assign the necessary permission sets and activate external credentials. To retrieve data from the core banking system, connect to MuleSoft and create an integration definition. To define the process for your entire dispute workflow, create and activate the service process definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[Configure the Dispute Object to Associate Financial Accounts with Dispute Requests](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_configure_the_dispute_object.htm&release=264.0.0&type=5)**  
    Link dispute records to financial accounts by creating a lookup relationship on the Dispute object. Service representatives can then associate disputes with the correct financial account during intake.
- **[Assign Transaction Dispute Management Permissions to User](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_transaction_dispute_management_permissions_to_user.htm&release=264.0.0&type=5)**  
    Assign the relevant permission sets, and configure object and field-level security for the Case object and other dispute-related objects. These settings authorize users to capture dispute details, see merchant alerts, and initiate chargebacks.
- **[Enable User Access to User External Credentials Object for Transaction Dispute Management](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_user_access_to_user_external_credentials_object.htm&release=264.0.0&type=5)**  
    To authenticate users with external systems, such as Mastercom®, enable access to the User External Credentials object. Users need this access to store the encrypted tokens required to perform callouts, such as retrieving transaction data or submitting chargebacks.
- **[Connect to MuleSoft and Enable Integration](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_connect_to_mulesoft_and_enable_integration.htm&release=264.0.0&type=5)**  
    To get financial transactions from a core banking system in the dispute intake form, connect your Salesforce and MuleSoft instances and enable integration between Salesforce and the core banking system.
- **[Create an Integration Definition for the Transaction Dispute Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_an_integration_definition.htm&release=264.0.0&type=5)**  
    Transaction Dispute Management uses fscserviceprocess.TransactionServiceIntegrationProvider integration definition. It calls the API to get the client’s financial transactions from the core banking system.
- **[Create the Transaction Dispute Management Service Process](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_a_transaction_dispute_spd_with_the_default_template.htm&release=264.0.0&type=5)**  
    Set up the dispute intake process by installing the prebuilt Transaction Dispute template in Unified Catalog.
- **[Configure Dispute Reason Codes and Reason Subcodes](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_configure_dispute_reason_codes_and_reason_subcodes.htm&release=264.0.0&type=5)**  
    When a service representative captures a transaction dispute request, they select a reason code and a reason subcode that describe the issue in the transaction. To make sure that these codes are available during the dispute intake process, add them as picklist values, and create dispute reason records.
- **[Enable Visa Resolve Online (VROL) Integration](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_enable_vrol_integration.htm&release=264.0.0&type=5)**  
    Enable the integration of Transaction Dispute Management with Visa to enrich Visa transactions data in the dispute intake form and to process Visa chargebacks.