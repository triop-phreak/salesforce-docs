---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84e84592dceb4b49130cc3921837c64b6c002bf909367c1a04089b5c9e844551
title: Obligation Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_obligation_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_obligation_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e90a36b6dd8a98ee25eea1d95f8b2f86231b6346ca1581c16b3fca4e015657e4
description: Associate obligations with contracts to track contractual commitments. Assign each obligation to an owner, monitor compliance status, and receive automated notifications when deadlines approach.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Obligation Management

Associate obligations with contracts to track contractual commitments. Assign each obligation to an owner, monitor compliance status, and receive automated notifications when deadlines approach.

The permissible actions for an obligation are dependent on the user’s persona. The obligation user can only view obligations. The obligation manager and assignee can track obligations by status: compliant, non-compliant, or at risk and filter obligations by state and party. Obligation Management also sends emails and in-app notifications. The notifications trigger when an obligation is assigned or deleted or the obligation status or metadata is updated.

You can easily associate Salesforce tasks for upcoming obligations within contracts, to meet obligations within defined time frames. For example, enable obligation assignees to stay on top of their contractual obligations and reduce potential risks by tracking payment due dates, contract terms, and renewals.

- **[Obligation Actions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_obligation_actions.htm&release=264.0.0&type=5)**  
    The permissible actions for an obligation depend on the persona. You can use the obligation actions on the Obligations tab on a contract record page.
- **[View Obligations Associated with a Contract](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_view_obligations_associated_with_a_contract.htm&release=264.0.0&type=5)**  
    Preview the obligations associated with a contract from the contract’s record page. The default obligation statuses are Compliant, Non-Compliant, and At Risk. The obligation manager can also configure additional custom obligation statuses.
- **[Obligation Creation](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_obligation_creation.htm&release=264.0.0&type=5)**  
    The obligation manager can create an obligation from the Obligations object and then associate it with a contract, or create an obligation directly from the contract's record page. You can create obligations for a contract with any status; however, the obligation state remains as On Hold until the contract is in the status defined in the Activate Obligations Based on Contract Status config value.
- **[Edit an Obligation](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_edit_an_obligation.htm&release=264.0.0&type=5)**  
    The obligation manager and obligation assignee assigned to an obligation can update the obligation. The obligation assignee can only update the status and the status change reason.
- **[Delete an Obligation](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_delete_an_obligation.htm&release=264.0.0&type=5)**  
    Only the obligation manager assigned to an obligation can delete the obligation.
- **[Change Obligation Owner](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_change_obligation_owner.htm&release=264.0.0&type=5)**  
    Only the obligation manager who created the obligation or the current obligation manager assigned to the obligation can change the ownership of the obligation to another obligation manager.
- **[Create a Salesforce Task for an Obligation](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_use_salesforce_task_for_obligations.htm&release=264.0.0&type=5)**  
    The obligation manager can easily create and associate Salesforce tasks for upcoming obligations within contracts, to track and meet obligations within defined time frames. They can then assign these specific tasks to an obligation assignee. The tasks can be recurring tasks, reminders, or one-time tasks.
- **[Obligation Management Personas and Supported Actions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_obligation_management_personas_and_supported_actions.htm&release=264.0.0&type=5)**  
    Obligation personas that support obligation management are obligation manager, obligation assignee, obligation user, digital experience manager, digital experience assignee and digital experience user.
- **[Relation Between Contract Status and Obligation State](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_relation_between_contract_status_and_obligation_state.htm&release=264.0.0&type=5)**  
    The default state of an obligation is On Hold. The state of the obligations associated with a contract is updated to Active, Inactive, or Expired based on any change in the contract's status and the start and end dates of the obligation.
- **[Default Obligation Values](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_default_obligation_values.htm&release=264.0.0&type=5)**  
    The default obligation management includes predefined states, status and supported obligation parties for obligations.