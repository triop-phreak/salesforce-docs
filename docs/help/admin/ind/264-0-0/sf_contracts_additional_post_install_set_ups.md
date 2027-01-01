---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ab874deb760e6f5547ad0cd348788f69ff512dbe4959a4e0a687a2333fcb1d5
title: Additional Set Up for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_additional_post_install_set_ups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_additional_post_install_set_ups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2e189cf9dd424a228f4a13524fb5cd0cc0d2c55d0ed68d949b11e28203cb3bc
description: The post installation steps includes a additional setups such as setting up partner communities, reorder contract statuses, integrate docusign with Salesforce Contracts and so on.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Additional Set Up for Salesforce Contracts

The post installation steps includes a additional setups such as setting up partner communities, reorder contract statuses, integrate docusign with Salesforce Contracts and so on.

## Optional: Set Up Partner Communities

Set up your partner community user to access the same Salesforce Contracts functionality as your internal end users. To set up Partner Communities, see [Setup Salesforce Contracts Partner Community User](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_clm_partner_community_user.htm&release=264.0.0&type=5 "Perform these tasks to set up the partner user in Salesforce Contracts.").

## Optional: Object State Transition

State model consists of references to a base object and its states. A state model can be applied to Opportunity, Quote, Order, Contract, or any standard object or custom object. The Salesforce Contracts application uses state models to transition contracts from one state to another. State Transition determines the valid transition between two states.

For example, a valid state transition for a contract object is from the Draft to In Approval Process. You can modify the state transitions as per your business needs. For more information, see [Default Object State Transition](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_default_contract_states_and_predefined_contract_actions_relationship.htm&release=264.0.0&type=5 "This reference shows the complete relationship between contract states, the actions available in each state, and the resulting state after each action runs.").

## Optional: Map Record Type to a Contract Type

If you create a Contract Type and Record Type, you must map the record type to the contract type. For instance:

- [Create Contract Record Type](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_contract_record_type.htm&release=264.0.0&type=5 "A contract record type can have only one contract type object as its parent, but a contract type object can have multiple contract record types as its child.").
- [Create Contract Type and Map to a Contract Record Type](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_contract_type_and_map_to_a_contract_record_type.htm&release=264.0.0&type=5 "Using contract type, you can manage different types of contracts within an org. From Setup, you can create a contract type or clone an existing contract type and modify it and map the contract type to one or more record types.").

## Optional: Configure Salesforce Contracts Analytics

Salesforce Contracts Analytics is a CRM Analytics powered solution that provides data-driven dashboards to analyze the data from various contract stages from creation to negotiation and approval.

With additional Salesforce Contracts Analytics licenses, you can can gain valuable insights into their contract lifecycles, facilitating better decision making and improved contract management practices. See [Salesforce Contracts Analytics Post-Installation Steps](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_salesforce_contracts_analytics_post-installation_steps.htm&release=264.0.0&type=5 "To see your data in the dashboards after you install Salesforce Contracts Analytics, you must schedule your app to refresh.") and [Permission Set Licenses for Salesforce Contracts Analytics](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_psl_for_salesforce_contracts_analytics.htm&release=264.0.0&type=5 "Either Revenue Intelligence PSL or CRM Analytics Plus PSL must be available alongside CLM Analytics PSL, which is bundled with all Industry Analytics SKUs. Your subscription determines which PSLs are accessible for user assignment.").

## Optional: Configure Clause Category

The Document Clause Library is a central repository of preapproved and prebuilt standardized template clauses that you can use to build contracts and other legal documents. When creating a clause set, you must select the category for the clause set to categorize your clauses. The system admin must define the clause categories for clauses in the setup. See [Configure Clause Category](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_clause_category.htm&release=264.0.0&type=5 "When creating a clause set, to categorize your clauses, select the category for the clause set. In Setup, the system admin defines the clause categories for clauses.").

## Optional: Integrate Microsoft 365 Azure Account with Salesforce

The Salesforce Contracts Connector for Word add-in app is a quick and efficient way to design and maintain document templates and also, create, and edit contract documents using the Word features in Microsoft 365. See [Integrate Microsoft 365 and Azure with Salesforce Contracts Manually](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_integrate_microsoft_365_azure_with_salesforce.htm&release=264.0.0&type=5 "Use the Salesforce Contracts Connector for Word add-in to design and maintain document templates, and create and edit contract documents using Word in Microsoft 365.").

## Optional: Obligation Management

Salesforce Contracts includes built-in obligation management capabilities. A contract can have one or more obligations associated with it. You can access the obligations associated with a contract from the contract's record page or access all the available obligations from the obligations object. See [Obligation Management Configuration](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_obligation_management.htm&release=264.0.0&type=5 "Achieve compliance, fulfill contractual commitments, and proactively mitigate risks by using the Obligation Management feature in Salesforce Contracts.") and [Obligation Management](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_obligation_management.htm&release=264.0.0&type=5 "Associate obligations with contracts to track contractual commitments. Assign each obligation to an owner, monitor compliance status, and receive automated notifications when deadlines approach.").

## Optional: Enable Customer Community Plus for Salesforce Contracts Setting

For the Customer Community Plus users to access contracts via APIs, their org must be provisioned with the Customer Community Plus licenses. Also, Salesforce admins must enable the Customer Community Plus for Salesforce Contracts setting. See [Enable Customer Community Plus for Salesforce Contracts Setting](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_enable_customer_community_plus_for_salesforce_contracts_setting.htm&release=264.0.0&type=5 "For the Customer Community Plus users to access contracts via APIs, their org must be provisioned with the Customer Community Plus licenses. Also, Salesforce admins must enable the Customer Community Plus for Salesforce Contracts setting.").

## Optional: Use Context Service to Create and Update Contracts

Contract admins can use the user-friendly mapping interface to create and update contracts from objects. Use Context Service as an integrated method to streamline operations across various use cases. Use Context Service to simplify the sharing and consumption of business application data. Context Service acts as a generic module and forms a layer between applications and procedures, enabling easy retrieval and use of data across various Salesforce clouds at every step of the process. See [Configure Context Service to Create and Update Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_context_services_to_create_and_update_contracts.htm&release=264.0.0&type=5 "Context Service provides a mapping interface for creating and updating contracts from standard and custom objects. Context Service replaces the XML field mapping framework with a configurable, point-and-click approach.").

## After Upgrading: Re-Enable Salesforce Contracts Connector for Word (Microsoft 365)

If you use Microsoft 365 Word features, re-enable the Salesforce Contracts Connector for Word (Microsoft 365) setting after upgrading to the latest version. See [Document Generation Settings for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_general_settings_for_document_generation.htm&release=264.0.0&type=5 "Understand the impact of the general setting options you select for the document generation users in your organization.").