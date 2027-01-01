---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba60f85e886208256e079ffecc40cff48b9ab8aada794d5f38735d80c5fd79dd
title: User Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_understanding_license_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_understanding_license_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b07774a155f3f6e1d5b4433d913371c04fe9a2e851c90bfa296c220d337ef71
description: Every user requires a user license to access Salesforce. Depending on your product, edition, and add-ons, there are various types of user licenses available. See how user licenses work to ensure you’re allocating them appropriately and effectively.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# User Licenses

Every user requires a user license to access Salesforce. Depending on your product, edition, and add-ons, there are various types of user licenses available. See how user licenses work to ensure you’re allocating them appropriately and effectively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Edition requirements vary for each user license type.</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip

• Looking for guidance on the types of user licenses that are available? See [User License Type Options](https://help.salesforce.com/s/articleView?id=platform.users_license_types_options.htm&release=264.0.0&type=5 "Salesforce offers many types of user licenses to support different business needs. The appropriate license for a user depends on the functionality they need and whether they're an internal employee or external user. To make informed licensing decisions and find the right fit for your users, review the user license type options that are available.").

• Need help with managing user licenses, such as changing or deactivating assigned licenses? See the end of this topic.

• Looking for license purchasing information? See the [Salesforce Product Pricing](https://www.salesforce.com/pricing/) page. To purchase or reduce paid licenses, contact your Salesforce account representative.

## How User Licenses Work

Each type of user license provides a baseline level of access to features and functionality in Salesforce. Each user can have only one user license. When deciding which user license type to assign, consider the person’s job functions and the permissions they need for their day-to-day tasks. For example:

- Allison needs access to custom apps, but not the full range of CRM functionality. Assign Allison a lower-cost Lightning Platform user license. This license type provides access to custom apps and objects, plus platform features like reports and workflows. CRM objects like opportunities and cases aren’t available.
- George needs full access to standard CRM apps and objects, so assign him a Salesforce user license. This license provides comprehensive CRM functionality, including accounts, contacts, opportunities, cases, and reports and dashboards.

Turn on more functionality for a user via permission set licenses, or by purchasing feature licenses or usage-based entitlements. With profiles and user permissions, you can adjust a user’s level of access to features and data. For example, some users only read records while others also create and delete records or create objects.

When adding a new user to your org, assign their user license as part of the creation process. For existing users, change the current user license by editing a user’s profile. Keep in mind that changing a user's license also removes any permission sets and permission set licenses currently assigned to them.

For help with the tasks discussed here, see the end of this topic.

## Member or Seat-Based Licenses vs. Login-Based Licenses

Some license types are available in both member-based (or seat-based) and login-based versions. The difference is in how you purchase and consume them.

Member- or seat-based licenses:

- Your org requires one license per user.
- Users have unlimited logins.
- Best for users who access Salesforce regularly.

Login-based licenses:

- Your org shares a set of monthly logins across your pool of users. You decide how many licenses to purchase.
- When a user logs in, they consume one login per day. This allocation is true even if they switch between sites or log in multiple times in that day (referred to as a unique login).
- Best for external users or internal users who only access Salesforce occasionally.
- Available for these user license types: Customer Community, Customer Community Plus, Partner Community, External Apps, Channel Account, and Salesforce Platform Login.

Salesforce calculates login credits differently depending on the license that you’re using. For more information, see [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&release=264.0.0&type=5 "The following licenses are used for external users: Customer Community, Customer Community Plus, Partner Community, External Apps, External Identity, and Channel Account.") and [Salesforce Platform License and Salesforce Platform Login License](https://help.salesforce.com/s/articleView?id=platform.users_license_types_PUL_PLL.htm&release=264.0.0&type=5 "The Lightning Platform and Lightning Platform Plus licenses contain the Salesforce Platform license. The Salesforce Platform license is designed for users who need access to custom apps but not to standard CRM functionality. This license is offered on a fixed per user/per month basis. The Salesforce Platform Login license with the Salesforce Platform permission set license gives users the same functionality and access as the Salesforce Platform license. But with this combination, you have the flexibility to pay per login, instead of paying a fixed amount per user, per month.").

## User Licenses Available for Your Org

Salesforce packages licenses in stock-keeping units (SKUs) to sell to customers. SKUs contain one or more licenses and capabilities. Generally, the name of the SKU and the license match, but not always. You can see the licenses that you’ve purchased from the Company Information page in Setup. Your Salesforce org also lists licenses that Salesforce still supports but no longer sells.

To learn which SKU and license combination is best for your business needs, or to purchase user licenses, contact your Salesforce account representative.

## Find Help for User License Management Tasks

- Review the user license types that are available to your org, including how many of each you’re currently using and the number still available. See [View Your Org’s User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_view.htm&release=264.0.0&type=5 "You can view your active licenses through either the Company Information page in Setup, or the Digital Wallet License Utilization tab.").
- Assign a different license type to a user. See [Update a User's License](https://help.salesforce.com/s/articleView?id=platform.users_license_types_migrate.htm&release=264.0.0&type=5 "You can move a user to a new license from the user’s profile. Before moving a user to another license, set up a profile for the new license type you’re moving the user to.").
- Reassign user licenses from existing users if you don’t have enough available licenses for new users. See [Deactivate Users](https://help.salesforce.com/s/articleView?id=platform.how_to_deactivate_users.htm&release=264.0.0&type=5 "To deactivate a user’s account so they can no longer log into Salesforce, complete these steps.").
- Create a custom report type to report on the user licenses currently assigned to users. See [See User License Assignments with a Custom Report Type](https://help.salesforce.com/s/articleView?id=platform.users_license_view_assignments.htm&release=264.0.0&type=5 "Create a custom report type to report on which user licenses your users are assigned.").
- Turn on more functionality for users. See [Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&release=264.0.0&type=5 "Permission set licenses entitle users to access additional features not included in their assigned user license. Users can be assigned any number of permission set licenses."), [Feature Licenses Overview](https://help.salesforce.com/s/articleView?id=platform.users_understanding_feature_licenses.htm&release=264.0.0&type=5 "A feature license entitles a user to access an additional feature that isn’t included with his or her user license, such as Marketing or WDC. Users can be assigned any number of feature licenses."), and [Usage-Based Entitlements](https://help.salesforce.com/s/articleView?id=platform.users_understanding_tenant_usage_entitlements.htm&release=264.0.0&type=5 "A usage-based entitlement is a limited resource that your organization can use on a periodic basis. For example, the allowed number of monthly logins to a Partner Community is a usage-based entitlement.").
- Adjust the levels of feature and data access that users have via profiles and user permissions. See [Give Users the Functionality They Need](https://trailhead.salesforce.com/content/learn/modules/salesforce-licensing/give-users-the-functionality-they-need) in Trailhead.