---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1854f5c752aa22df240939fb3683f57ab68315b954c70f9b893cc2dbaef7e64d
title: Understanding Licence Models and Product Keys
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/license_product_keys.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/license_product_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18ea1f26a11411e54b2b845cba3cacdda0686b794dea9090a43e12150fefe71a
description: Understand Tableau license models, editions, product keys, and subscriptions.
---
[Skip to main content](#main-content)

# Understanding Licence Models and Product Keys

This topic describes the different licensing models and the product keys or subscriptions that may be associated with them. A useful visual of how product keys are represented in Tableau Server can be found in [tsm licences list](https://help.tableau.com/current/server-linux/en-gb/cli_licenses_tsm.htm#TSMLicenseList). The [Tableau Customer Portal](http://customer.tableausoftware.com/) will also display product key information including type and seat count.

When viewing product keys using [tsm licences list](https://help.tableau.com/current/server-linux/en-gb/cli_licenses_tsm.htm#TSMLicenseList) (Tableau Server), or in the Tableau Customer Portal (Tableau Desktop and Tableau Prep Builder), note the product specific prefixes.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Product Key Prefix</td><td>Description</td></tr><tr><td>TC</td><td>Tableau Creator product key, can be used to activate or deactivate <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> and <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>.</td></tr><tr><td>TD</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> product key, can be used to activate or deactivate <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> only. This is a legacy product key that is no longer sold or provided.</td></tr><tr><td>TS</td><td><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> product key, can be used to activate or deactivate <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>. Tableau Server product keys can be role-based, core-based or feature-based.</td></tr></tbody></table>

## Term licensing models

Tableau’s term “licence model” is defined by the metric that permits use of Tableau Server. Term licences are also called subscription licences. Tableau currently sells access to Tableau Server with subscription licences. In the subscription licence model, customers pay a yearly subscription fee. If the subscription expires, the software will stop working.

Tableau Server subscription licences are either role-based or core-based subscriptions. A single license key can be purchased with all roles and features and this license is called an Updatable Subscription License (USL). Only one key needs to be activated on Tableau Server to represent the entire purchase.

Previous subscription licences (non-USL) were provided with one role type per key and the licences were "stacked" and activated together to obtain the purchased configuration on Tableau Server.

- A _role-based licence_ allows you to deploy Tableau Server on a single computer or on multiple computers in a cluster. Each user that accesses Tableau Server must be licensed and assigned a role. Administrators can add users based on available licences of each type.
- A _core-based licence_ imposes no constraints on the number of user accounts in Tableau Server. Instead, the licence specifies the maximum number of computer cores on which you can run Tableau Server. You can install Tableau Server on a single computer or across multiple computers as a multi-node cluster, as long as the total number of cores in all the computers does not exceed the total number that the licence allows.
    
    Not all processes installed with Tableau Server impact the calculation of total number of cores used. A subset of processes is considered "licensed processes". Core licensing is calculated only on computers running licensed processes. If a computer has one or more licensed processes installed on it, the cores on that computer count toward the total cores used. For more information about licensed processes, see [Licensed processes](https://help.tableau.com/current/server-linux/en-gb/processes.htm#LicensedProcess).
- An _updatable subscription licence_, enables you to consolidate licences and update your Tableau Servers using a single product key. You can add new features, adjust capacity, and apply licence renewals to a single existing Tableau Server licence. You no longer need to add new licences or replace existing ones. USL:
    
    - Simplifies key management by reducing the number of product keys that you must manage for ease of maintenance.
    - Minimises service interruptions because you don’t have to restart Tableau Server after renewing a licence, adjusting capacity or adding new features.

For Updatable Subscription Licences (USL), your product key in the Tableau Customer Portal does not change even when updated with new features or changes to role counts. With the non-USL subscription licence model, you get a new key in your Customer Portal after each licence renewal. A new product key will appear in the TSM web UI after the previous product key expires when viewing a non-USL subscription product key. For Updatable Subscription Licences (USL), your product key does not change in the UI or Tableau Customer Portal. In the Tableau Customer Portal, USL licences display a selected Is USL Key tick box on the Licence Detail page or by **true** in the Is USL Key column on the Licences tab.

In the output returned by [tsm licences list](https://help.tableau.com/current/server-linux/en-gb/cli_licenses_tsm.htm#TSMLicenseList), the TYPE field describes the user licence metric. In the Tableau Services Manager Web UI, hover over the Type field (or column) to verify if the key is an Updatable Subscription Licence (USL) product key.

### Role-based licence model

Tableau offers role-based term licences that grant a range of capabilities at various price points. Four types of role-based term licences are available: Display, Viewer, Explorer and Creator.

- _Display licences_ let users share and display Tableau content with a broad, internal audience of users who consume dashboards via shared displays with no interaction. There is no separate site role for Display licences; when using a Display licence, administrators create a dedicated login account for each licensed Display location, which is not the same as an individual user’s login account, and assign the maximum site role of Viewer.
- _Viewer licences_ let users view and interact with workbooks in Tableau Server. Viewer licences also let users access Tableau Mobile, add comments to workbooks, export visuals in various formats, download workbook summary data, create subscriptions for themselves and receive data-driven alerts.
- _Explorer licences_ are similar to the user-based licences available in previous Tableau Server releases, and include the capabilities provided with Viewer licences and additional capabilities. An Explorer licence allows access to workbook authoring capabilities using a web browser, as well as a full set of collaboration features.
- _Creator licences_ permit a wide range of capabilities when using Tableau Server, and also grant use of Tableau Desktop and Tableau Prep Builder. A Creator licence allows all the capabilities available under the Explorer licence, as well as the following capabilities when using Tableau Server:
    - Create and publish new workbooks from a new data source.
    - Edit embedded data sources in the Data pane.
    - Create and publish new data connections.
    - Use login-based licence management activation on Tableau Desktop and Tableau Prep Builder.

**Note**: Tableau Server Administrators will always consume the highest role available. If you activate a product key that contains the Creator role, the Tableau Server Administrator(s) will take this role. If the highest role available on Tableau Server is an Explorer, the Server Administrator will take the Explorer role. If a Creator role is added to a server where no Creators are currently activated, any existing Server Administrator accounts using Explorer licences will automatically convert to use Creator licences.  
  
TSM administrator accounts do not require licences.

For non-USL licences, product keys are used to activate and add licences to Tableau Server. When an update to capacity or functionality is purchased with a non-USL product key, the Tableau Server Administrator can activate these additional product keys. For USL product key(s), one product key is activated that contains all roles and features. If a USL licence has been updated to change functionality, features or role counts, no additional product keys will be issues or need to be activated.

For Updatable Subscription Licence (USL) product key(s), when a key has been updated with a new subscription term, feature or role count change, the Server ATR service automatically obtains these updates and no additional key(s) need to be activated. USL licences and Server ATR activations do not require refreshes to obtain these changes. Everything will be handled by the Server ATR service. For a USL product key using the non-Server ATR activation method, refreshes need to occur to obtain the update to the USL product key. For non-USL product keys, when an update to capacity or functionality is purchased, additional product keys are provided in the Tableau Customer Portal that you need to activate on Tableau Server.

If you're using non-USL product keys, select a Tableau Server Creator product key from the Tableau Customer Portal to ensure that you can create a Tableau Server Administrator. Explorer and Viewer product keys can then be activated to add additional licences. Once the product keys have been activated, administrators can add users and assign them site roles, which automatically consume available licences.

In the output returned by [tsm licences list](https://help.tableau.com/current/server-linux/en-gb/cli_licenses_tsm.htm#TSMLicenseList), the CREATOR, EXPLORER, VIEWER fields display the number of licences for each role licence type. For non-USL product keys, each role is governed by its own product key. Therefore, if your organisation has purchased licences for all three roles, then you must activate three product keys. For USL product key(s), one key has all roles and features which is reflected in TSM.

### Core-based licence model

In a core licensing model, the licence defines the number of total computer cores the server can run on, instead of how many users can be added. This means the server can support virtually unlimited users (as Explorers or Viewers; the legacy term for these types of roles was "interactors"). Core-based licence also allows a [Guest User](https://help.tableau.com/current/server-linux/en-gb/users_guest.htm) account, which is not possible with role-based licensing.

However, core licensing on its own does not include Creator seats on the server (those site roles will be greyed out when adding users).

New data sources can only be added to the server by publishing from Tableau Desktop or via a browser by a user with a Creator site role on the server. Therefore, there must either be (a) a user with a Creator site role on the server, or (b) a licensed Tableau Desktop and a user with Explorer (can publish) site role. For route (b), there are two ways to licence Tableau Desktop in a core-based server organisation:

- At least one role-based Creator licence (which includes Tableau Desktop and Tableau Prep Builder), or
- At least one licensed Tableau Desktop that uses a legacy Tableau Desktop product key.

Note that if a Creator licence is stacked on a server with core-based licensing, that role-based Creator licence will be consumed by an admin. The only way to give a Creator site role to a non-admin user is to first ensure that all admins have Creator licences. Only then can additional Creator licenses be used to assign a Creator site role to non-admin users.

In the output returned by [tsm licences list](https://help.tableau.com/current/server-linux/en-gb/cli_licenses_tsm.htm#TSMLicenseList), the TYPE field will display the number of cores that are licensed. Additionally, the GUEST ACCESS field will display `true`.

## Embedded Analytics usage-based model

Tableau’s Embedded Analytics offering is a usage-based licence for Tableau Server that’s made available to customers who want to embed Tableau Server functionality into an external facing solution to provide Tableau content and insights to clients outside of their organisation.

**Note:** Embedded Analytics licences cannot be used in the same environment as full-use licences. To change to an Embedded Analytics licence, first deactivate your existing full-use licences and then activate the Embedded Analytics licence.

For example, consider an organisation that runs a service where they analyse consumer data and generate reports on behavioural patterns regarding different consumer demographics. In this scenario, Tableau Server acts in support of a specific proprietary application titled ‘Demographics Analyser’ and connects with exported TXT files and an SQL database. The organisation makes visualisations available to its clients in a secure portal, where clients log in to manage their account and view the results. End users are uniquely identified by the account they use to access the portal. This determines the number of User-Based Embedded Analytics Server licences.

The Embedded Analytics licence is not displayed in the output returned by [tsm licences list](https://help.tableau.com/current/server-linux/en-gb/cli_licenses_tsm.htm#TSMLicenseList). To verify the licence contact [Customer Success](https://www.tableau.com/en-gb/support/customer-success).

## Perpetual licence model (legacy)

In the past, Tableau sold access to Tableau Server with perpetual licences. Although these licences are no longer available, some customers use this licensing arrangement.

In the perpetual licence model, customers paid a maintenance subscription that was renewed annually. If maintenance expires, the software continues to work, but the customer loses access to technical support and software upgrades. Purchasing annual maintenance for perpetual licences is no longer possible.

Perpetual licences were either sold for a specific number of users, called interactors, or for a specific number of cores:

- Interactor licensing is a named-user model where customers purchased licences by the seat, similar to current role-based licensing. However, unlike role-based licensing, where different access roles are priced accordingly, in interactor licensing, licences were unbound by role. Licensed users could be Server admins, Site admins, Publishers, Interactors or Viewers. User roles were set by the administrator only as a means to manage access to content and server configuration.
    
    If you activate a valid Server Interactor key on version 2020.4 or later, the Interactor count is mapped to the Explorer role.
    
    Interactor perpetual core licences cannot use login-based license management. You must purchase a Creator term licence, also called a Creator subscription licence, in order to use login-based licence management with Tableau Desktop or Tableau Prep Builder.
- Perpetual core licensing has the same model as subscription core licensing, it specifies the number of computer cores the software can be run on and supports unlimited users and a guest account.

In the output returned by [tsm licences list](https://help.tableau.com/current/server-linux/en-gb/cli_licenses_tsm.htm#TSMLicenseList), the TYPE filed displays `Perpetual`. Note also that the MAINT EXP date is also displayed.

## Licence editions

Licence editions include a suite of features and functionality to which users are entitled. Licence editions cannot be mixed within a deployment, meaning all users on a deployment must be on the same licence edition. Consider the needs of your entire deployment when selecting your licence edition.

### Tableau Cloud licence editions

- #### Tableau Standard Edition Licence
    
    Tableau Standard edition is the base Tableau Cloud edition. It provides Tableau Cloud access for each licensed user, governance, collaboration, data prep and visual analytics functionality.
- #### Tableau Enterprise Edition Licence
    
    Enterprise edition is designed for sophisticated business environments on Tableau Cloud. It is ideal for organisations that require advanced administration, security and data management functionality to scale to more users in more complex data environments and meet Enterprise standards.
    
    For more information and a list of features included with Tableau Enterprise, see [About Tableau Enterprise](https://help.tableau.com/current/server-linux/en-gb/to_tab_enterprise_features.htm).
- #### Tableau Cloud+ Edition Licence
    
    Tableau Cloud+ edition is available exclusively for Tableau Cloud. It is tailored for wall-to-wall adoption of AI-powered, self-service analytics. It encompasses premium features tailored for larger or more complex deployments like premium AI functionality with Tableau Agent, a 50 site limit, Release Preview and Premier Success for Tableau Cloud.
    
    For more information and a list of features included with Tableau Cloud+ edition, see [About Tableau Cloud+](https://help.tableau.com/current/online/en-gb/to_tab_plus_features.htm "Link to topic covering Tableau+ features") in the Tableau Cloud Help.
- #### Tableau+ Bundle Licence
    
    Tableau+ Bundle is available for Tableau Cloud. It includes agentic analytics with Tableau Next, and the Tableau Cloud+ edition licence.
    
    For more information and a list of features included with Tableau+ Bundle, see [About Tableau+ Bundle](https://help.tableau.com/current/online/en-gb/to_tab_plus_features.htm "Link to topic covering Tableau+ features") in the Tableau Cloud Help.

### Tableau Server licence editions

- #### Tableau Standard Edition Licence
    
    Tableau Standard edition is the base Tableau Server edition. It provides Tableau Server access for each licensed user, governance, collaboration, data prep and visual analytics functionality.
- #### Tableau Enterprise Edition Licence
    
    Enterprise edition is designed for sophisticated business environments on Tableau Server. It is ideal for organisations that require advanced administration, security and data management functionality to scale to more users in more complex data environments and meet Enterprise standards.
    
    For more information and a list of features included with Tableau Enterprise, see [About Tableau Enterprise](https://help.tableau.com/current/server-linux/en-gb/to_tab_enterprise_features.htm).
- #### Tableau Server+ Edition Licence
    
    Server+ edition is designed for organisations that want the full power of Tableau Server with the flexibility and intelligence to scale further. It is ideal for enterprises that require expanded deployment environments (1 production and up to 6 additional non-production environments for testing), accelerated setup with pre-built containers, and premium success support to drive adoption and maximise value across their organisation.
    
    For more information and a list of features included with Tableau Server+ edition, see [About Tableau Server+](https://help.tableau.com/current/server-linux/en-gb/tab_server_plus_features.htm).

## Private Connect licensing

If you have Tableau Cloud with a Tableau Enterprise or Tableau Cloud+ edition, or Tableau+ Bundle, Private Connect is available for purchase as an add-on licence. You need an add-on licence for each private connection.

You also need to purchase data usage blocks to send and receive data over the private connection. Private connection data usage is billed per terabyte.

Monthly summaries of usage are sent as described in [Monthly Account Summary FAQs](https://help.salesforce.com/s/articleView?id=000390885&type=1). Cloud administrators that want more frequent and granular statistics can use the [Activity Log](https://help.tableau.com/current/server-linux/en-gb/activity_log_overview.htm) to get usage. The private connection Endpoint ID that appears in the list of private connections in Tableau Cloud Manager maps to `endpointID` in activity log events.

## Feature licences

**Important:** As of 16 September 2024, Advanced Management and Data Management are no longer available as independent add-on options. Advanced Management and Data Management capabilities are only available if you previously purchased these, or if you purchased certain licence editions: Tableau Enterprise, Tableau Cloud+ or Tableau+ Bundle (available for Tableau Cloud), or Tableau Enterprise or Tableau Server+ (available for Tableau Server).

Feature licences are sold differently than other licences. Features with independent licences must be licensed for every user (or all cores) in the deployment. A deployment includes a licensed production Tableau Server installation and licensed non-production Tableau Server installations that support the production installation.

These features are licensed annually, and in the context of licensing, the availability of these features to the user base are “all or none”.

- Data Management
- Advanced Management
- Login-based Licence Management

**Note:** Updatable subscription licences include both features and roles in one licence. You no longer need to activate multiple licences and product key(s) for different features and their associated roles.

### Data Management

The Data Management licence includes Tableau Catalog and Tableau Prep Conductor for a single Tableau Server deployment, which may be role-based or core-based. For more information, see [About Data Management](https://help.tableau.com/current/server-linux/en-gb/dm_overview.htm).

Data Management may require resource cores, which specifies the computing power that is used to run flows for Prep Conductor. Servers with core-based licensing are required to purchase at least four Resource Cores (included in the Enterprise edition). See [Licence Data Management](https://help.tableau.com/current/server-linux/en-gb/dm_license.htm).

In the output returned by [tsm licences list](https://help.tableau.com/current/server-linux/en-gb/cli_licenses_tsm.htm#TSMLicenseList), a single product key for Data Management is indicated by the DATA MANAGEMENT field, which displays `true` under the appropriate licence.

### Advanced Management

Tableau Server Advanced Management is licensed on a per-deployment basis, which may be role-based or core-based. For more information on Advanced Management and the capabilities included, see [About Tableau Advanced Management on Tableau Server](https://help.tableau.com/current/server-linux/en-gb/itm_intro.htm).

In the output returned by [tsm licences list](https://help.tableau.com/current/server-linux/en-gb/cli_licenses_tsm.htm#TSMLicenseList), a single product key for Advanced Management is indicated by the SERVER MANAGEMENT ADD-ON field, which displays `true` under the appropriate licence.

### Login-based Licence Management

Login-based licence management (LBLM) simplifies licensing for Tableau Desktop and Tableau Prep Builder. Instead of using product keys, these products are activated when a user with a Creator's licence authenticates with Tableau Server. If a customer is using Tableau Desktop or Tableau Prep Builder without Tableau Server, LBLM cannot be used.

**Note**: As of Tableau Server version 2023.1, LBLM is supported in offline deployments. To deploy Tableau Server with LBLM enabled, you must configure Tableau Server to use Authorisation-To-Run (ATR) Service. For more information, see [Activate Tableau Server Offline](https://help.tableau.com/current/server-linux/en-gb/activate_off.htm).

For more information, see [Login-based Licence Management](https://help.tableau.com/current/server-linux/en-gb/license_lblm.htm).

In the output returned by [tsm licences list](https://help.tableau.com/current/server-linux/en-gb/cli_licenses_tsm.htm#TSMLicenseList), a single product key for login-based licensed management is indicated by the LBLM field, which displays `true` under the appropriate licence.