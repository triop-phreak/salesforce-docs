---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dfeee540c8afea1b17ce99d676d84a07cd86b6862182fd80959db7de2ca2e730
title: User provisioning and group synchronisation
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_active_directory_synchronization.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_active_directory_synchronization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 920e956788aad4a81ea6500faf67b8e1e636214bbcbd05f9180166f3426c9d24
description: Blueprint guidance on provisioning users and synchronizing Active Directory groups in Tableau.
---
[Skip to main content](#main-content)

# User provisioning and group synchronisation

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

If you are using Active Directory authentication, you should synchronise all Active Directory groups on a regular schedule using the General tab of the Settings page for the server. If you run Tableau Server on Linux, external directory communication is configured and managed with an LDAP identity store. In the context of user and group synchronisation, Tableau Server configured with an LDAP identity store is equivalent to Active Directory. Active Directory synchronisation features in Tableau Server function seamlessly with properly configured LDAP directory solutions ([Windows](https://help.tableau.com/current/server/en-gb/groups_globalsync.htm) | [Linux](https://help.tableau.com/current/server-linux/en-gb/groups_globalsync.htm)).

## Tableau Cloud

You can automate adding or removing users from Tableau Cloud or adding or removing members from groups using your identity provider (IdP). Tableau Cloud IdP user management uses the System for Cross-domain Identity Management (SCIM) standard, which is an open standard for automating the exchange of user identity information. Okta and OneLogin IdPs are currently supported for SCIM. For more information, see [Automate User Provisioning and Group Synchronisation through an External Identity Provider](https://help.tableau.com/current/online/en-gb/scim_config_online.htm).