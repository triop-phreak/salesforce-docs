---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54f1685c7d5b00c891db8add26a15d11482129e3f72f1cbea43430a1a1fed50a
title: User Provisioning and Group Synchronization
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_active_directory_synchronization.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_active_directory_synchronization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b8896ed063bfa412921e1ae79040c354dd597477e88f66bfeef6b456aa77fcb
description: Blueprint guidance on provisioning users and synchronizing Active Directory groups in Tableau.
---
[Skip to main content](#main-content)

# User Provisioning and Group Synchronization

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

If you are using Active Directory authentication, you should synchronize all Active Directory groups on a regular schedule using the General tab of the Settings page for the server. If you run Tableau Server on Linux, external directory communication is configured and managed with an LDAP identity store. In the context of user and group synchronization, Tableau Server configured with LDAP identity store is equivalent to Active Directory. Active Directory synchronization features in Tableau Server function seamlessly with properly configured LDAP directory solutions ([Windows](https://help.tableau.com/current/server/en-us/groups_globalsync.htm) | [Linux](https://help.tableau.com/current/server-linux/en-us/groups_globalsync.htm)).

## Tableau Cloud

You can automate adding or removing users from Tableau Cloud or adding or removing members from groups using your identity provider (IdP). Tableau Cloud IdP user management uses the System for Cross-domain Identity Management (SCIM) standard, which is an open standard for automating the exchange of user identity information. Okta and OneLogin IdPs are currently supported for SCIM. For more information, see [Automate User Provisioning and Group Synchronization through an External Identity Provider](https://help.tableau.com/current/online/en-us/scim_config_online.htm).