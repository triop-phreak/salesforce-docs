---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7a83b14397a70eba7d7da4e5a29537ee7397ef07c48b0783ee352129b26336e
title: Tableau Cloud Manager REST API Overview
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/cloud-manager/index.md
canonical_url: https://help.tableau.com/current/api/cloud-manager/en-us/index.html
source_site: help.tableau.com
content_type: documentation
content_hash: 2d8671327fd75d16d7a86fab67ded32a2429a7326c83a7b0d77109ce5dc74e42
description: Documentation for the Tableau Cloud Manager
---
# Tableau Cloud Manager REST API Overview

  

Tableau Cloud Manager (TCM) REST API provides cloud administrators a programmatic way to oversee your organization’s Tableau Cloud sites. With TCM REST API, cloud administrators can create and edit sites, manage users, monitor license consumption across multiple sites, and monitor activity, all from a single location. Any changes made within TCM are applied at the top level element, also called a tenant, and then shared across all associated sites, ensuring streamlined administration and governance.

- TCM is separate service from Tableau Cloud, with its own authentication and REST interface.
- TCM enables you to centrally administer and configure multiple Tableau Cloud sites and their users in a “tenant” element.
- TCM enables you to create new sites on a tenant.

For more information about TCM, see [About Tableau Cloud Manager](https://help.tableau.com/current/online/en-us/cloud_manager_intro.htm).

### Understanding administration in TCM

The tenant is the administrative layer that holds all the sites, and a site is a contained environment where teams can work independently. This structure allows for centralized control at the tenant level and flexible management at the site level, enabling organizations to scale their use of Tableau Cloud efficiently and securely.

**Tenants**

- A **tenant** in Tableau Cloud is the top-level administrative layer that encompasses your organization’s Tableau Cloud deployment. It’s the container that holds your Tableau Cloud sites, users, and licenses.
- A **cloud administrator** is a user with a role, added in TCM, that enables them to manage tenant configuration and content through the TCM UI and Tableau Cloud Manager (TCM) REST API.

**Sites on a tenant**

- A **site** on a tenant is a typical Tableau Cloud site.
- The behavior of features like workbooks, data sources, users, roles, licenses, permissions, and more, operate in the same way as Tableau Cloud sites that are not on a tenant.
- A site on a tenant can be accessed through the [Tableau REST API](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api.htm).
- Existing sites can be migrated to a tenant.

**Users on a tenant**

- A **user**, in the context of a site in a TCM tenant, is a typical Tableau Cloud user.
- After a user is added to a TCM tenant, that user identity can be added to any site within the tenant. An existing Tableau Cloud user can be migrated to a tenant by itself, in a batch, or in the context of migrating a site to a tenant. A tenant user can also be created directly.

### TCM REST API methods

The TCM REST API provides methods for managing a tenant and its members in the following categories. Currently, cloud administrator permissions are required for all REST API requests.

- **[Administrative Methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Administrative-Methods)** enable you to get information about: the current REST API session; a tenant’s status, region, and globally configured site capabilities; and metrics for the different types of users of a site or tenant.
- **[Admin Profile Methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Admin-Profile-Methods)** enable you to create and add admin profiles to sites; and assign users to those admin profiles.
- **[Authentication Methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods)** enable you to create, view, and revoke personal access tokens (PATs) that authenticate you in the service. Also enables you to configure, view, and delete universal access token (UAT) configurations and its associated JWTs that can authenticate you to TCM REST API and Tableau REST API. You can use the sign in methods to retrieve a session access token that enables REST API requests for the duration of the session.
- **[Capacity Methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Capacity--Methods)** enable you to manage and monitor certain capacity across the sites on the tenant.
- **[Integration Methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Integration-Methods)** enable you to register, view, update, and delete the client apps (for example, MCP clients) that connect to Tableau on behalf of users; and generate new client secrets for those client apps.
- **[Platform Data Methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Platform-Data-Methods)** enable you to manage event logs and entity snapshots for the tenant and site.
- **[Single Sign-on Methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Single-Sign-on-Methods)** enable you to create, view and delete authentication configurations for the tenant and site.
- **[Site Methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Site-Methods)** enable you to create sites and projects, and view, suspend, reactivate and delete sites on a tenant.
- **[Tenant Methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Tenant-Methods)** enable you to get information about a tenant and to find out if a tenant name is unique.
- **[User Methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/User-Methods)** enable you to create, import, delete users; view details of users and the resources related to users; update some of a user’s attributes.

#### Postman

Our Tableau Cloud Manager Postman collection of requests enables you to construct, send, and examine HTTP requests to the Tableau Cloud Manager (TCM) API without writing initial code. Postman is a free online app used by many developers for prototyping API calls, investigating issues, and generating request code in a variety of languages.

See the [TCM REST API collection](https://www.postman.com/salesforce-developers/salesforce-developers/folder/h3ksyyu/tableau-cloud-manager-rest-api?action=share&creator=0) in Postman.