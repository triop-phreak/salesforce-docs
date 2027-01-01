---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5f25854f84c7b1aed075a5552a65b7543bced60845f92a7cc5f222e2e73e46f
title: Obligation Management Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_configure_obligation_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_obligation_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8eb8412942dc08afabb0f11d3c156dc545c6dddc75e8801a2260835d861f3e13
description: Achieve compliance, fulfill contractual commitments, and proactively mitigate risks by using the Obligation Management feature in Salesforce Contracts.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Obligation Management Configuration

Achieve compliance, fulfill contractual commitments, and proactively mitigate risks by using the Obligation Management feature in Salesforce Contracts.

## See Also

[Obligation Management](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_obligation_management.htm&release=264.0.0&type=5 "Associate obligations with contracts to track contractual commitments. Assign each obligation to an owner, monitor compliance status, and receive automated notifications when deadlines approach.")

[Relation Between Contract Status and Obligation State](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_relation_between_contract_status_and_obligation_state.htm&release=264.0.0&type=5 "The default state of an obligation is On Hold. The state of the obligations associated with a contract is updated to Active, Inactive, or Expired based on any change in the contract's status and the start and end dates of the obligation.")

- **[Create Obligation Status Picklist Value](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_obligation_status_picklist_value.htm&release=264.0.0&type=5)**  
    The default obligation statuses are Compliant, Non-Compliant, and At Risk. Configure additional custom obligation statuses. These custom obligation statuses are available when you create and update any obligation.
- **[Activate Obligations Based on Contract Status](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_activate_obligations_based_on_contract_status.htm&release=264.0.0&type=5)**  
    Configure the Activate Obligations Based on Contract Status setting to control when obligations transition from On Hold to Active, Inactive, or Expired. The default value is Activated.
- **[Configuration of Obligation Notifications](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_obligation_notifications.htm&release=264.0.0&type=5)**  
    The CLM admin can notify your users with timely email and in-app notifications for obligations. In-app notifications are enabled by default, and you can disable email notifications. The notifications trigger when an obligation is assigned or deleted or when the obligation status or metadata is updated.
- **[Define Sharing Settings for Obligations](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_define_sharing_settings_for_obligations.htm&release=264.0.0&type=5)**  
    To make the obligation records created by your obligation manager accessible to all users within an org, system admins must define the sharing settings.