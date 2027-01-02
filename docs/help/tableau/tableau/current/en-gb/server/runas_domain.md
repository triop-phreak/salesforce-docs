---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51130be9cd5fcf0ab9151100029ed54b9a27359d1ea0a19c12e75ec0f9780933
title: Domain Trust Requirements for Active Directory Deployments
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/runas_domain.md
canonical_url: https://help.tableau.com/current/server/en-gb/runas_domain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7bbbd01bb75d20da6c73b96827127b44accb43a7594c3b7b34056d07002f9e5
description: Understand domain trust requirements for Active Directory deployments of Tableau Server.
---
[Skip to main content](#main-content)

# Domain Trust Requirements for Active Directory Deployments

When you run Tableau Server in an Active Directory environment across multiple domains (either in the same Active Directory forest or in different forests), some Tableau functionality is dependent on the trust relationship between the domains. For example, some administrators manage users in domains that are separate from where they deploy server applications, such as Tableau Server. In other organisations, a Tableau Server deployment might be shared with external partners or with different partners in the organisation. Finally, Windows-authenticated data sources, such as SQL Server, MSAS, or Oracle, that Tableau Server connects to may also be in other domains.

If it's feasible, we recommend configuring two-way trust between all domains that interact with Tableau Server. If this is not possible, Tableau Server can be configured to support user authentication where a one-way trust has been configured. In this case, a one-way trust between domains is supported when the domain in which Tableau Server is installed is configured to trust the domain where user accounts reside.

The following illustration shows one-way trust between the domain where Tableau Server is installed and the domain where user accounts reside:

![Two triangles, one labelled "users.lan" and the other "dev.local", with an arrow denoting "trust" directed towards the former.](/tableau/current/en-gb/server/en-gb/Img/runas_oneway_trust.png)

In this scenario, Tableau Server is in the dev.local domain, and users from the users.lan Active Directory domain are imported into Tableau Server. A one-way trust is required for this scenario; specifically, the dev.local domain is configured to trust the users.lan domain. Users in the users.lan domain can access Tableau Server in the dev.local with their normal Active Directory credentials. However, you may need to update the domain nickname on Tableau Server before users log on with the nickname. Refer to the [Tableau Knowledge Base](http://kb.tableau.com/articles/Issue/users-from-new-domain-unable-to-log-in-and-do-not-appear-in-user-list?lang=en-gb) for more information.

When you configure Tableau Server for this scenario, specify the primary user domain during installation. See [Configure Initial Node Settings](https://help.tableau.com/current/server/en-gb/config_general.htm). To ensure that Tableau Server can connect to other Active Directory domains, you must also specify other domains that Tableau Server connects to by setting the `wgserver.domain.accept_list` option with TSM. For more information, see [wgserver.domain.accept\_list](https://help.tableau.com/current/server/en-gb/cli_configuration-set_tsm.htm#wgserver-domain-acceptlist).

The Run As service account must also have query (Read) access to each domain from which users will be imported.

**Note:** In some scenarios where the Run As service account does not have permission to query a secondary domain where users are, it may be necessary to configure ldap binding using an account which does have permissions to all user domains. When doing this, we recommend using gssapi binding in lieu of simple binding. For more information, see [LDAP with GSSAPI (Kerberos) bind](https://help.tableau.com/current/server/en-gb/plan_identity_store.htm#gssapi).

Kerberos single sign-on is supported in this one-way trust scenario.

Review [User Management in Deployments with External Identity Stores](https://help.tableau.com/current/server/en-gb/users_manage_ad.htm) to understand how multiple domains, domain naming, NetBIOS, and Active Directory user name format influence Tableau user management.

### Connecting to live data in one-way trust scenarios

In the one-way trust scenario, users connecting to Tableau Server can connect to live data that's hosted in the cloud or on any other data source on premises that does not rely on Windows authentication.

Data sources that require Windows-authentication might have additional authentication requirements that complicate the scenario, or that can even prevent Tableau Server users from connecting. This is because Tableau Server uses the Run As service account for authentication with such data sources. If you are running Tableau Server in a different domain than data sources that use Windows authentication, verify that the Run As service account that is used for Tableau Server can access the data source.