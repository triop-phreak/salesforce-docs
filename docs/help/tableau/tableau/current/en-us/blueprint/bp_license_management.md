---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8fbe10cc024d9f42c8802fe12bd25c6f6e6f12b751c337d46e6de4ab35218d63
title: Tableau License Management
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_license_management.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_license_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96f1dcec7ca648d624f2c4cec3fb5a8488bf67e68da987d898fd75cdc5d48280
description: Blueprint guidance on managing role-based Tableau licenses, including LBLM and grant role on sign-in.
---
[Skip to main content](#main-content)

# Tableau License Management

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

After purchasing role-based licenses, you should manage them according to your organization's software license processes for allocating to new Tableau users, changing Tableau license levels as analytical skills increasing, and reclaiming available Tableau licenses when someone leaves the company. Login-based license management and grant role on sign in are available in Tableau Server and Tableau Cloud.

With the [core license model](https://help.tableau.com/current/server/en-us/license_product_keys.htm#corebased-license-model), there are no Creator users that can leverage LBLM. Stacking role-based licenses with a core license will allow the assigned Creator users to activate Desktop and Prep by signing in to a server (LBLM). Contact your Tableau sales representative if you are interested in using the core license model.

## Login-Based License Management

Login-based license management, helps you manage licensing for users with Creator roles on Tableau Server and Tableau Cloud. Users with Explorer or Viewer roles cannot use this feature. If you're using Role Based Subscriptions with Tableau Server or Tableau Cloud, you can simplify your license management using login-based license management to eliminate separate Tableau Desktop and Tableau Prep Builder product keys. You only need to manage one or more product keys for on-premises Tableau Server, or in the case of Tableau Cloud, you don't need to manage any product keys at all. For more information, see Login-Based License Management ([Tableau Server](https://help.tableau.com/current/server/en-us/license_lblm.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-us/license_lblm.htm)).

Note: Login-based license management is the default license management and activation option for Tableau Cloud. For Tableau Desktop used with Tableau Server in an on-premises environment, login-based license management requires a special login-based license management-enabled product key. If your Tableau Server is not enabled for login-based license management, contact your Tableau sales representative to obtain a special login-based license management-enabled product key.

## Grant Role on Sign In

Beginning in 2020.3, grant role on sign in allows an Administrator to add all individuals at an organization to a given site quickly, without needing to know or assign the appropriate role (Creator, Explorer, Viewer). Instead, a minimum role is assigned to the group to which a user belongs. Until those group members actually sign in, they will remain unlicensed and the minimum role will be granted on a first-come, first-served basis. For more information, see Grant Role on Sign In ([Tableau Server](https://help.tableau.com/current/server/en-us/grant_role.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-us/grant_role.htm))

The benefits of Grant Role on Sign In include:

- Adding all potential users within your organization quickly
- Removes the need for users to request licenses, resolving the potential for Admin bottlenecks
- Only consuming a seat or license for those who actually activate by logging in
- Compatibility with new groups and existing groups
- Time savings due to mitigation of one-off license allocation, saving time
- Synergies with Login-Based License Management to simplify Creator license management
- Eases the transition from legacy or core licensing model to Role Based licensing

BEST PRACTICE RECOMMENDATIONS:

- Make licensing changes before enabling the grant role on sign in option, such as unlicensing users who have never signed in. User's existing site roles won't change when the feature is enabled (only when they sign in). Once enabled, members in the group cannot be "demoted" to a lower role (including unlicensed) without first being removed from the user group.
- Users receiving subscriptions should stay licensed. If you have users receiving subscriptions to Tableau dashboards but aren't signing in to Tableau, this feature will cause their subscriptions to stop working. We recommend keeping these folks licensed (this might be your boss's boss), so they can receive the data they need—even if they rarely or never sign in.
- Enable access for everyone. If you're getting started with Tableau, we recommend bringing all potential users into Tableau as unlicensed users. This way, any user can get instant access while you optimize your usage. You can monitor adoption by looking at the group membership and scale-up licenses as needed.