---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41e7b5d17c1c4ed9973af85595947a8bb8cba690670917d9a833b2b3f10d1358
title: Tableau licence management
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_license_management.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_license_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f74eb8ca16352b70b038f0a7debcc96eed912aafe7ae33068745e187e983663
description: Blueprint guidance on managing role-based Tableau licenses, including LBLM and grant role on sign-in.
---
[Skip to main content](#main-content)

# Tableau licence management

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

After purchasing role-based licences, you should manage them according to your organisation's software licence processes for allocating to new Tableau users, changing Tableau licence levels as analytical skills increase, and reclaiming available Tableau licences when someone leaves the company. Login-based licence management and grant role on sign in are available in Tableau Server and Tableau Cloud.

With the [core licence model](https://help.tableau.com/current/server/en-gb/license_product_keys.htm#corebased-license-model), there are no Creator users that can leverage LBLM. Stacking role-based licences with a core licence will allow the assigned Creator users to activate Desktop and Prep by signing in to a server (LBLM). Contact your Tableau sales representative if you are interested in using the core licence model.

## Login-based licence management

Login-based licence management helps you manage licensing for users with Creator roles on Tableau Server and Tableau Cloud. Users with Explorer or Viewer roles cannot use this feature. If you’re using Role-Based Subscriptions with Tableau Server or Tableau Cloud, you can simplify your licence management using login-based licence management to eliminate separate Tableau Desktop and Tableau Prep Builder product keys. You only need to manage one or more product keys for on-premises Tableau Server, or in the case of Tableau Cloud, you don’t need to manage any product keys at all. For more information, see Login-based licence management ([Tableau Server](https://help.tableau.com/current/server/en-gb/license_lblm.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-gb/license_lblm.htm)).

Note: Login-based licence management is the default licence management and activation option for Tableau Cloud. For Tableau Desktop used with Tableau Server in an on-premises environment, login-based licence management requires a special login-based licence management-enabled product key. If your Tableau Server is not enabled for login-based licence management, contact your Tableau sales representative to obtain a special login-based licence management-enabled product key.

## Grant role on sign-in

Beginning in 2020.3, grant role on sign-in allows an administrator to add all individuals at an organisation to a given site quickly, without needing to know or assign the appropriate role (Creator, Explorer, Viewer). Instead, a minimum role is assigned to the group to which a user belongs. Until those group members actually sign in, they will remain unlicensed and the minimum role will be granted on a first-come, first-served basis. For more information, see Grant role on sign-in ([Tableau Server](https://help.tableau.com/current/server/en-gb/grant_role.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-gb/grant_role.htm))

The benefits of grant role on sign-in include:

- Adding all potential users within your organisation quickly
- Removes the need for users to request licences, resolving the potential for admin bottlenecks
- Only consuming a seat or licence for those who actually activate by logging in
- Compatibility with new groups and existing groups
- Time savings due to mitigation of one-off licence allocation, saving time
- Synergies with login-based licence management to simplify Creator licence management
- Eases the transition from legacy or core licensing model to role-based licensing

BEST PRACTICE RECOMMENDATIONS:

- Make licensing changes before enabling the grant role on sign-in option, such as unlicensing users who have never signed in. Users’ existing site roles won’t change when the feature is enabled (only when they sign in). Once enabled, members in the group cannot be “demoted” to a lower role (including unlicensed) without first being removed from the user group.
- Users receiving subscriptions should stay licensed. If you have users who are receiving subscriptions to Tableau dashboards but aren’t signing in to Tableau, this feature will cause their subscriptions to stop working. We recommend keeping these people licensed (they might be your boss’s boss), so they can receive the data they need – even if they rarely or never sign in.
- Enable access for everyone. If you’re getting started with Tableau, we recommend bringing all potential users into Tableau as unlicensed users. This way, any user can get instant access while you optimise your usage. You can monitor adoption by looking at the group membership and scale-up licences as needed.