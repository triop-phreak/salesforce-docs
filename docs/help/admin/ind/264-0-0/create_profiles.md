---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8255ce4b1773a92bfc051af45fb2d2a63ac20d53ec351dd1fbca2a7aa2f9d60
title: Set Up Access for Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbed43e866bc31975b46932235e8074476541d2c263da46b82330d3c91c3f126
description: Learn how to create and manage Revenue Cloud users and assign them appropriate profiles and permission sets tailored to their job roles.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Access for Revenue Cloud

Learn how to create and manage Revenue Cloud users and assign them appropriate profiles and permission sets tailored to their job roles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

#### See Also

- [Manage Users](https://help.salesforce.com/s/articleView?id=platform.users_mgmt_overview.htm&type=5&language=en_US)
- [Create Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_cloning.htm&type=5&language=en_US)

## Create Users and Profiles

To begin, create users for Revenue Cloud. Then assign users the appropriate permission sets to access Revenue Cloud. When you create a user, you must also assign a profile. Profiles define default settings for users. Some organizations create their own profiles, while others choose to use profiles included with Salesforce.

Remember, users can have only one profile, but can have many permission sets assigned to them.

A business can have several profiles to fit its operational needs. You can create custom profiles using the API, or clone existing profiles and customize them to reflect your organization’s structure and requirements.

## Assign Permission Sets

A permission set is a collection of settings and permissions that give users access to various functions. Permission sets extend users’ functional access without changing their profiles and are the recommended way to manage your user permissions. Create permission sets that contain the permissions necessary for your users to complete a specific job or task. You can either clone an existing permission set or create a new one.

After creating your users, assign permission sets based on their job roles. To grant a user a permission via a permission set or permission set group, the user must have a user license or permission set license that supports that permission.

To learn about assigning permission sets to your users, see [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).

## Customizing Permissions

If you customize ARC, such as adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the ARC permission set in addition to your custom permission sets. This approach ensures users always have the latest default permissions and is an alternative to cloning permission sets.

## Revenue Cloud Permission Sets

This table outlines the recommended permission set assignments for each Revenue Cloud feature in the following help articles. You can customize each user by assigning the appropriate permission sets according to your business requirements.

 
| Features | Permission Sets |
| --- | --- |
| Product Catalog Management | [Product Catalog Management Editions and Permission Sets](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&type=5&language=en_US) |
| Salesforce Pricing | [Salesforce Pricing Editions, Permission Sets, and Personas](https://help.salesforce.com/s/articleView?id=ind.pricing_permissions_salesforce_pricing.htm&type=5&language=en_US) |
| Rate Management | [Rate Management Permission Set Licenses](https://help.salesforce.com/s/articleView?id=ind.rm_rate_management_psls.htm&type=5&language=en_US) |
| Product Configurator | [Product Configurator Users, Profiles, and Permission Sets](https://help.salesforce.com/s/articleView?id=ind.product_configurator_product_configurator_permissions.htm&type=5&language=en_US) |
| Transaction Management | [Personas and Permissions Sets for Transaction Management](https://help.salesforce.com/s/articleView?id=ind.qocal_permissions_for_quote_and_order_capture.htm&type=5&language=en_US) |
| Dynamic Revenue Orchestrator | [Permissions in Dynamic Revenue Orchestrator](https://help.salesforce.com/s/articleView?id=ind.dro_permissions_in_dynamic_revenue_orchestrator.htm&type=5&language=en_US) |
| Usage Management | [Permission Set Licenses, Personas, and User Permissions for Usage Management](https://help.salesforce.com/s/articleView?id=ind.um_usage_management_psls_and_personas.htm&type=5&language=en_US) |
| Billing | [Assign Permissions to Access Billing Features](https://help.salesforce.com/s/articleView?id=ind.billing_permission_sets.htm&type=5&language=en_US) |
| Salesforce Contracts | [Permission Set Licenses for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_permission_set_licenses_for_salesforce_contracts_.htm&type=5&language=en_US) |
| Salesforce Document Generation | [Who can use Salesforce Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_who_can_use_four.htm&type=5&language=en_US) |