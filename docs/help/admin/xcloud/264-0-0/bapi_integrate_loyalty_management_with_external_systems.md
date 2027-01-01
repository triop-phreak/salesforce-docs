---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 475ccf14eb1bae19108b6b7beed696beb0d75575a56d6a71941c60e8081fe3ce
title: Integrate Loyalty Management with External Systems
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/bapi_integrate_loyalty_management_with_external_systems.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.bapi_integrate_loyalty_management_with_external_systems.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 329c6bb9075bf4b3074d71e02d6a4c00d0b76c6a8b0cfd4b265387f3772f325a
description: Loyalty Management comes with a set of developer resources, such as business APIs, invocable actions, and standard objects that you can use to integrate your loyalty programs with external systems, such as point of sales, reservations, booking, billing, service, and operations. For example, to create a transaction journal and credit points to members for online purchases, you can integrate your external website with a business API that can run the relevant loyalty program process.
products:
  - Loyalty Management
release: "264"
---
# Integrate Loyalty Management with External Systems

Loyalty Management comes with a set of developer resources, such as business APIs, invocable actions, and standard objects that you can use to integrate your loyalty programs with external systems, such as point of sales, reservations, booking, billing, service, and operations. For example, to create a transaction journal and credit points to members for online purchases, you can integrate your external website with a business API that can run the relevant loyalty program process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

- **[Business APIs for Automating Loyalty Processes](https://help.salesforce.com/s/articleView?id=xcloud.bapi_business_apis_for_automating_loyalty_processes.htm&release=264.0.0&type=5)**  
    Use Business APIs to integrate external systems with Loyalty Management for performing everyday processes of your loyalty program, such as updating member details, crediting points, or issuing vouchers.
- **[Configurable Business APIs](https://help.salesforce.com/s/articleView?id=xcloud.bapi_configurable_business_apis.htm&release=264.0.0&type=5)**  
    For repetitive and complex loyalty tasks, Loyalty Management comes with process templates that you can run using the configurable business APIs. Each process template contains a set of predefined process parameters and rules. You can clone a process template to create a program process.
- **[Static Business APIs](https://help.salesforce.com/s/articleView?id=xcloud.bapi_static_business_apis.htm&release=264.0.0&type=5)**  
    The simpler tasks that don’t require customization are left as Business APIs. They have a fixed payload of parameters. You can change the parameters but not the structure.
- **[Invocable Actions in Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.bapi_action_apis.htm&release=264.0.0&type=5)**  
    You can create and manage loyalty programs for your organization using the standard and custom invocable actions. For example, change member tier based on their loyalty points, assign and process benefits based on their tier, manage loyalty points for a member, issue voucher for a member, and cancel redemption transactions for a member. You can also use Actions to integrate data in third-party systems with Loyalty Management.
- **[Standard Objects](https://help.salesforce.com/s/articleView?id=xcloud.bapi_standard_objects.htm&release=264.0.0&type=5)**  
    Loyalty Management uses objects on the Salesforce core platform and the SObject APIs are available for all Loyalty objects. SObject APIs are defined on top of the Salesforce Objects. These APIs retrieve basic metadata for a specified object, or create a record for the specified object. For example, this resource can be used to retrieve the metadata for the Account object using the GET method, or create an Account object using the POST method.
- **[Loyalty Management Point of Sale API](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_pos.htm&release=264.0.0&type=5)**  
    Integrate Loyalty Management with a Point of Sale system to manage customer loyalty programs and transactions with ease. You can integrate Loyalty Management with a POS system through Loyalty Management POS API Unlocked Package or through a combination of the unlocked package and Loyalty Management POS API Powered by MuleSoft. A Point of Sale (POS) system unifies in-store and online operations and provides the best experience for an existing or new member by using secure API requests. Use the APIs to get member profile details, enroll individual members in a loyalty program, manage vouchers, and create accrual and redemption orders.