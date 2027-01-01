---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed2fbed0cfd20a6a348f3751b435cfe48a0f6b46f49913ba9ca9088a39a5512f
title: Route-Based Assignments for Users (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_route_based_assignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_route_based_assignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cf6d643889e309deba6d371ded4b1c7124e822f2174f269c072426d6119db96
description: Manage account manager relationships by using route assignments instead of territorial assignments made through org units or trade org units. Improve the setup and user experience for Consumer Goods Cloud users such as sales representatives and merchandisers. Instead of providing users with a broad set of features and data relevant to an entire region (territory), give them access to task-focused features. With this setup, users can access the features, customer information, and tours they need.
products:
  - Consumer Goods
release: "264"
---
# Route-Based Assignments for Users (Enhanced Model)

Manage account manager relationships by using route assignments instead of territorial assignments made through org units or trade org units. Improve the setup and user experience for Consumer Goods Cloud users such as sales representatives and merchandisers. Instead of providing users with a broad set of features and data relevant to an entire region (territory), give them access to task-focused features. With this setup, users can access the features, customer information, and tours they need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Key Considerations for Route-Based Assignments

Consider these requirements for route-based sales representatives.

- Both the account and the user are assigned to a route. So, be sure account manager relationships are present.
- Get the new Route Sales synchronization configuration for sales and merchandising routes from Static Resources. The Route Sales synchronization profile synchronizes all accounts and their related data for assigned tours.
- Route sales users need the CGCloud Retail Route Sales User permission set. This is in addition to the permission sets needed for Retail Execution. See [Assign Permission Sets to Managed Package Users](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_offline_app_permsets.htm&release=264.0.0&type=5 "Give users access to specific features and functions without altering the existing profiles of the users.").

## Route-Based Sales Representative Capabilities

Here are some activities that a route sales representative can perform.

- Conduct store and audit activities
- Perform product surveys (checking out-of-stock, distribution status)
- Execute asset audits (checking status, position, taking notes)
- Check promotion compliance in the store
- Take orders from retailers
- Inventory overview
- Start or end tour, and review vehicle details
- Use sales folders

Route sales representatives can’t check in or check out products. They also can't create and execute van sales orders.

## Implementation and Customization

- Consumer Goods Cloud doesn't provide an out-of-the-box user interface.
- Use the sync configuration in your implementation to create a tour-based User Interface (UI). This lets nondrivers conduct tour visits.
- Use the Visual Studio (VS) Code-based Modeler to customize the user's cockpit. You can customize the user's cockpit by removing or adding cards.

- **[Set Up a Route Sales User (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_setup_route_sales_user.htm&release=264.0.0&type=5)**  
    Create or clone a user profile to set up a route sales user in Consumer Goods Cloud (CG Cloud). Then assign the route sales user permission set. This setup enables the user to manage and carry out retail store activities using the CG Cloud mobile app.