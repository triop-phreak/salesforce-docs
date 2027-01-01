---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c22d63d4cda011811a01ba646b4d056d74830cd6e05df58b3511c93b2d5ea7bd
title: Secure Components with Strict Security Checks in Omnistudio for Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_secure_components_strict_security_checks_managed_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c239a38574ea27a2d9e81c7aa515277b8b66c4cdd57f76792fae4899540151a
description: Salesforce enhanced how Omnistudio for Managed Packages checks user access, validates input, and connects to other systems.
products:
  - Omnistudio
release: "264"
---
# Secure Components with Strict Security Checks in Omnistudio for Managed Packages

Salesforce enhanced how Omnistudio for Managed Packages checks user access, validates input, and connects to other systems.

With the `RuntimeStrictSecurity` flag enabled, these checks apply to both the runtime and the Omnistudio designers. The flag is off by default, so you can review each change, prepare your org, and turn it on when you're ready. Each section explains the change, where the check applies, what to review, how to get ready, and the expected results. The check for OmniAnalytics tracking manager messages uses `RuntimeEnhancedSecurity`.

## Use HTTPS Script URLs for External Tracking

To protect your org, the OmniAnalytics tracking manager loads vendor scripts only from secure (HTTPS) URLs. If a script URL doesn't use HTTPS, the vendor script doesn't load, and tracking events don't reach your analytics service. No error appears for users.

**Where It Applies**

- External tracking in Omnistudio for Managed Packages.

**Getting Ready**

1. From Setup, enter Custom Settings in the Quick Find box, and click **Custom Settings**.
2. Next to General Settings, click **Manage**, and check whether `OmniAnalyticsEnabled` is `true`.
3. If it is, open the Vlocity Web Tracking Configurations tab, and check that the **Script URL** in each active configuration starts with `https://`.
4. If it doesn't, change the URL to the HTTPS version from your vendor.

**Next Steps**

- Confirm that tracking events still reach your analytics service.

## License Check for Omnistudio REST Endpoints

Salesforce enhanced Omnistudio REST endpoints in Omnistudio for Managed Packages. With the `RuntimeStrictSecurity` flag enabled, the Generic Invoke, Integration Procedure, Data Mapper, and DataPack REST endpoints confirm that each authenticated caller has an Omnistudio permission set license before the request runs. A request from a user without a qualifying license returns HTTP 403 (access denied).

The REST endpoints include:

- `/services/apexrest/omnistudio/v1/DataRaptor/`
- `/services/apexrest/omnistudio/v1/IntegrationProcedure/`
- `/services/apexrest/omnistudio/v1/VlocityDataPacks/`
- `/services/apexrest/omnistudio/v1/GenericInvoke/`

Only users with one of these permission set licenses can directly or indirectly access the REST endpoints:

- Omnistudio (`OmniStudioDesigner`)
- Omnistudio User (`OmniStudioRuntime`)
- Omnistudio Runtime for Communities (`OmniStudioRuntimeCC`)

**Where It Applies**

- Integrations that call Omnistudio REST endpoints.

On-platform Omniscripts and Flexcards that use Apex controller calls work as before.

**What to Review**

- Internal users or Experience Cloud users who call Omnistudio REST endpoints.
- Guest users don't need a license for this check.

**Getting Ready**

1. Identify users who call Omnistudio REST endpoints.
2. Validate their permission set license.
3. Enable the `RuntimeStrictSecurity` flag in a sandbox, and test your affected flows. Then enable the flag in production.

## Approved Named Credentials for Omniscript HTTP Actions

Salesforce enhanced Named Credential callouts from Omniscript HTTP Actions in Omnistudio for Managed Packages. With the `RuntimeStrictSecurity` flag turned on, Omniscript HTTP Actions call only approved Named Credentials.

An HTTP Action callout runs only when its Named Credential is set on an HTTP Action in an active Omniscript or is added to the `NamedCredentialCalloutAllowlist` setting.

Users get an error if the Named Credential isn't approved, or if the REST path or HTTP method isn't supported.

**What to Review**

- Named Credentials that Omniscript HTTP Actions use.
- Named Credentials passed as input parameters to the `DefaultOmniScriptNamedCredentialCallout` Apex class in Integration Procedure Remote Actions.
- Named Credentials passed as input parameters to the `DefaultOmniScriptNamedCredentialCallout` Apex class in custom Apex classes.

**Getting Ready**

1. Add Named Credentials that aren't set on an HTTP Action in an active Omniscript to the `NamedCredentialCalloutAllowlist` setting. For example, add credentials that only draft Omniscripts use, or that Integration Procedure Remote Actions or custom Apex classes pass to the `DefaultOmniScriptNamedCredentialCallout` Apex class. See [Create a Named Credential Allowlist](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&release=264.0.0&type=5).
2. If an HTTP Action has a full URL in REST Path, select a Named Credential and change REST Path to a relative path that starts with `/`.
3. Query parameters are URL-encoded before they're sent. If an HTTP Action sends values that are already encoded, remove that encoding so that the values aren't encoded twice. Confirm that the external API accepts the encoded values.
4. Turn on `RuntimeStrictSecurity` in a sandbox. Test your affected Omniscripts, including in preview, and then turn on the flag in production.

**Component Assessment Support**

The Omnistudio Component Assessment report finds these components.

- Omniscripts with HTTP Actions that use a Named Credential, including SOAP/XML HTTP Actions, and the Named Credentials that these HTTP Actions use.
- Omniscripts, Integration Procedures, and Flexcards with Remote Actions that use the `DefaultOmniScriptNamedCredentialCallout` class, and the Named Credentials that the class uses.

The report can't find these items. Review them yourself.

- Custom Apex classes and Lightning web components that call the `DefaultOmniScriptNamedCredentialCallout` class.

Search your custom code for the `DefaultOmniScriptNamedCredentialCallout` class, and note the Named Credentials that it passes to the `NCCallout` method.

Find the users who use such components and provide the right access.

**Next Steps**

- Run the Omnistudio Component Assessment tool. See [Run the Component Assessment Tool in Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_run_component_assessment_tool_managed_package.htm&release=264.0.0&type=5 "Run the Omnistudio Component Assessment tool to find the Omniscripts, Integration Procedures, Flexcards, and Data Mappers that the strict security checks affect.").
- Add each reported Named Credential to the `NamedCredentialCalloutAllowlist` setting. See [Create a Named Credential Allowlist](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&release=264.0.0&type=5).

## Approved Destinations for Flexcard REST Data Sources

Salesforce enhanced REST data sources in Flexcards and Vlocity Cards in Omnistudio for Managed Packages. With the `RuntimeStrictSecurity` flag turned on, Flexcards and Vlocity Cards that use REST data sources call only the web endpoints and Named Credentials that you approve.

- **Web:** A Web REST data source calls a URL only if the URL's https origin is added to the `OmnistudioWebEndpointsAllowlist` setting.
- **Named Credential:** A Named Credential REST data source runs only when the Named Credential's developer name is added to the `NamedCredentialCalloutAllowlist` setting.

Users get an error if the URL isn't in the `OmnistudioWebEndpointsAllowlist` setting or the Named Credential isn't in the `NamedCredentialCalloutAllowlist` setting.

**What to Review**

- URLs configured in the Flexcard and Vlocity Card Web REST data sources.
- Every Named Credential that Flexcard and Vlocity Card data sources use.

**Getting Ready**

1. Add the https origins of the URLs that Flexcards and Vlocity Cards call to the `OmnistudioWebEndpointsAllowlist` setting. See [Create a Web Endpoint Allowlist](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&release=264.0.0&type=5).
2. Add the Named Credentials that Flexcards and Vlocity Cards use to the `NamedCredentialCalloutAllowlist` setting. See [Create a Named Credential Allowlist](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&release=264.0.0&type=5).
3. If your cards use REST data sources, make sure that **Disable Datasource REST** is deselected in the Card Framework Configuration custom setting.
4. Turn on `RuntimeStrictSecurity` in a sandbox. Test your affected Flexcards and Vlocity Cards at runtime and in designer preview, and then turn on the flag in production.

**Component Assessment Support**

The Omnistudio Component Assessment report finds these components.

- Flexcards with REST data sources that use a Named Credential.

Find the users who use such components and provide the right access.

**Next Steps**

- Run the Omnistudio Component Assessment tool. See [Run the Component Assessment Tool in Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_run_component_assessment_tool_managed_package.htm&release=264.0.0&type=5 "Run the Omnistudio Component Assessment tool to find the Omniscripts, Integration Procedures, Flexcards, and Data Mappers that the strict security checks affect.").
- Add each reported Named Credential to the `NamedCredentialCalloutAllowlist` setting. See [Create a Named Credential Allowlist](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&release=264.0.0&type=5).

## Create a Web Endpoint Allowlist

To create a web endpoint allowlist, create a record for the `OmnistudioWebEndpointsAllowlist` setting. Where you create the record depends on whether your org has an Omnistudio license and which data model it uses.

In orgs with an Omnistudio license that use the standard data model:

1. From Setup, in the Quick Find box, enter Omni Interaction Configuration, and then select **Omni Interaction Configuration**.
2. Click **New Omni Interaction Configuration**.
3. In the Label field, enter OmnistudioWebEndpointsAllowlist. The Name field is auto-populated from the label.
4. In the Value field, enter the https origins of the URLs, separated by commas. For example, enter https://api.example.com,https://maps.example.org.
5. Save your changes.

In orgs without an Omnistudio license or orgs that use the custom data model:

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Next to General Settings, click **Manage**.
3. Click **New**.
4. In the Name field, enter OmnistudioWebEndpointsAllowlist.
5. In the Value field, enter the https origins of the URLs, separated by commas. For example, enter https://api.example.com,https://maps.example.org.
6. Save your changes.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_tip.png)

Tip Enter only the origin: `https://` plus the host name. Omnistudio ignores any path in an entry, so `https://api.example.com` allows `https://api.example.com/v1/accounts`. Entries aren't case-sensitive.

## Create a Named Credential Allowlist

To create a Named Credential allowlist, create a record for the `NamedCredentialCalloutAllowlist` setting. Where you create the record depends on whether your org has an Omnistudio license and which data model it uses.

In orgs with an Omnistudio license that use the standard data model:

1. From Setup, in the Quick Find box, enter Omni Interaction Configuration, and then select **Omni Interaction Configuration**.
2. Click **New Omni Interaction Configuration**.
3. In the Label field, enter NamedCredentialCalloutAllowlist. The Name field is auto-populated from the label.
4. In the Value field, enter the developer names of the Named Credentials, separated by commas. For example, enter Billing\_API,Shipping\_API.
5. Save your changes.

In orgs without an Omnistudio license or orgs that use the custom data model:

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Next to General Settings, click **Manage**.
3. Click **New**.
4. In the Name field, enter NamedCredentialCalloutAllowlist.
5. In the Value field, enter the developer names of the Named Credentials, separated by commas. For example, enter Billing\_API,Shipping\_API.
6. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Remote Site Settings and Named Credential setup are still required as before. The allowlists are an extra check, not a replacement.

## Secure Query and Search Data Sources in Vlocity Cards (Angular)

Salesforce enhanced Query (SOQL) and Search (SOSL) data sources in Vlocity Cards in Omnistudio for Managed Packages. With the `RuntimeStrictSecurity` flag turned on, these data sources run with the access of the user who views the card.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note This security enhancement applies only if you're using Vlocity Cards (Angular).

- Queries and searches run in user mode, so the user's object permissions, field-level security, and sharing rules apply. A user who can't read an object or field that the query uses gets an error instead of data.
- For guest users and community or portal users, add every object that a query uses to the `OmniStudioGuestAllowedObjects` setting, including objects reached through relationship fields. For example, `SELECT Account.Name FROM Contact` needs both Contact and Account. If the setting is empty or missing, Query and Search data sources return no data for these users.
- Setup, audit, and identity objects can't be queried through a card data source by any user, including admins. For example:
    - Setup objects, such as `ApexClass`, `ApexTrigger`, and `ApexPage`
    - Audit objects, such as `SetupAuditTrail` and `LoginHistory`
    - Identity objects, such as `Profile` and `PermissionSet`
- User objects, such as `User` and `UserRole`, can't be the main object of a query or the object in a `RETURNING` clause. User fields through a relationship, such as `Owner.Name`, still work.
- Queries that can't be fully checked are rejected with a "not permitted" message. These queries include:
    - `TYPEOF` queries
    - SOQL queries that use table aliases, such as `SELECT a.Name FROM Account a`
    - SOSL searches without a `RETURNING` clause, such as `FIND {Acme} IN ALL FIELDS`
    - Queries on unknown objects
    - Queries with malformed syntax
- `VlocityOverrideImplementation` no longer applies to Vlocity Card data sources.

**Where It Applies**

- Vlocity Cards (Angular) with Query or Search data sources, on internal pages and on Experience Cloud sites.
- Custom code, such as Apex, Visualforce, or JavaScript remoting, that calls the Vlocity Card dynamic query methods. This code gets the same checks as Vlocity Card data sources.

Flexcard Query and Search data sources aren't affected. Data Mapper, Integration Procedure, Apex Remote, and REST data sources on Vlocity Cards work as before.

**What to Review**

- Vlocity Cards (Angular) that use Query or Search data sources, and the users who view them.
- For cards on Experience Cloud sites, every object that each query uses, including objects in relationship fields.
- Queries on setup, audit, or identity objects, and queries with User as the main object.
- Queries that use `TYPEOF` or table aliases, and SOSL searches without a `RETURNING` clause.
- Custom code that calls the Vlocity Card dynamic query methods, and any `VlocityOverrideImplementation` that you use with Vlocity Card data sources.

**Getting Ready**

1. Give the users who view these cards Read access to the objects and fields that the queries use. Use a permission set or the guest user profile.
2. For cards on Experience Cloud sites, add every object that the queries use to the `OmniStudioGuestAllowedObjects` setting. See [Set Up the Object Allowlist for External User Queries in Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_setup_datasource_allowlist.htm&release=264.0.0&type=5 "Specify which objects Experience Cloud guest users and authenticated community or portal users can query when custom components send SOQL or SOSL through the Omnistudio HandleData() and HandleDataCards() methods, so that external users reach only the data that your site needs.").
3. Replace queries on setup, audit, or identity objects with a Data Mapper or Apex Remote data source.
4. Remove table aliases from SOQL queries, and add a `RETURNING` clause to SOSL searches.
5. Turn on `RuntimeStrictSecurity` in a sandbox, test your Vlocity Cards as an internal user and as a guest user, and then turn on the flag in production.

**Component Assessment Support**

The Omnistudio Component Assessment report finds these components.

- Vlocity Cards with SOQL or SOSL data sources, and the objects that the main query uses.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note For complex implementations with nested queries, we recommend that you check the objects manually in Vlocity Cards.

Find the users who use such components and provide the right access.

**Next Steps**

- Run the Omnistudio Component Assessment tool. See [Run the Component Assessment Tool in Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_run_component_assessment_tool_managed_package.htm&release=264.0.0&type=5 "Run the Omnistudio Component Assessment tool to find the Omniscripts, Integration Procedures, Flexcards, and Data Mappers that the strict security checks affect.").
- Give card users Read access to the reported objects and fields.
- For cards that guest users or Experience Cloud users view, add the reported objects to the `OmniStudioGuestAllowedObjects` setting.

## Parent Record Access for Omniscript File, Image, and PDF Elements

Salesforce enhanced how Omniscript File and Image elements and the PDF action work with files in Omnistudio for Managed Packages. With the `RuntimeStrictSecurity` flag turned on, Omniscript checks the user's access to the parent record of a file before it uploads, shows, or removes the file. Before this update, these actions ran without checking the user's access to that record.

Users without the needed access to the parent record get an error, and the file isn't uploaded, shown, or removed. Flexcards aren't affected.

**Where It Applies**

- Omniscripts with File or Image elements that specify a parent object ID.
- Omniscripts with PDF actions that specify an attachment parent ID.
- Internal users, and guest users on Experience Cloud sites.

**What to Review**

- Omniscripts that use File elements, Image elements, or PDF actions with a parent ID value. In production, the parent ID is usually a merge field that resolves to a record, such as an account or case, at runtime.
- For each Omniscript, the object that the parent ID points to and the users who run the Omniscript, including guest users.

**Getting Ready**

Users need this access to the parent record's object.

 
| Action | Access Needed on the Parent Record |
| --- | --- |
| Upload a file or image | Edit |
| Open or view an uploaded file | Read |
| Remove an uploaded file | Delete |

1. Give each user who runs these Omniscripts the access in the table, along with sharing access to the parent records.
2. For guest users, grant this access on the guest user profile, and set up guest sharing rules for the parent records.
3. Turn on `RuntimeStrictSecurity` in a sandbox. Test your Omniscripts as an internal user and, if you use them, as a guest user. Then turn on the flag in production.

## Apex Class Access for Remote Actions That Use Continuation

Salesforce enhanced how remote actions that use continuation run in Omnistudio for Managed Packages. With the `RuntimeStrictSecurity` flag turned on, Omnistudio checks that the user has access to the Apex class that a remote action calls with continuation. Remote actions that don't use continuation already check Apex class access.

Users without access to the Apex class get an error that says they don't have access to the class.

**Where It Applies**

- Omniscript Remote Actions with **Use Continuation** selected.
- Integration Procedures that call Apex classes with continuation.

**What to Review**

- Remote actions with continuation turned on, and the Apex class that each one calls.
- The users who run these components, including guest users.

**Getting Ready**

1. In the profiles or permission sets of these users, grant Apex Class Access to each target class. For guest users, update the guest user profile.
2. Turn on `RuntimeStrictSecurity` in a sandbox. Test your Omniscripts and Integration Procedures, and then turn on the flag in production.

## Object and Field Access Checks for Data Mapper Load

Salesforce enhanced how Data Mapper Load runs in Omnistudio for Managed Packages. With the `RuntimeStrictSecurity` flag turned on, the Data Mapper Load checks the user's object access and field-level security before it creates or updates records.

If the user doesn't have access to the object, or to any one of the fields that the Data Mapper Load maps, the Data Mapper Load fails with an error.

**Where It Applies**

- Data Mapper Load.

**What to Review**

- The objects that each Data Mapper Load creates or updates records in, and the fields that it maps.
- The users who run the Data Mapper Load, including guest users and Experience Cloud site users.

**Getting Ready**

1. In the profiles or permission sets of these users, grant Create and Edit access to each object that the Data Mapper Load writes to, and Edit access to each mapped field. For guest users, update the guest user profile.
2. Turn on `RuntimeStrictSecurity` in a sandbox. Test your Data Mapper Load, and then turn on the flag in production.

- **[Component Assessment Security Tool for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_security_tool_managed_package.htm&release=264.0.0&type=5)**  
    Use the Omnistudio Component Assessment tool to find the Omnistudio components that need changes before you turn on the strict security checks. The tool generates an Omnistudio Component Assessment report that lists affected components and what to change.

#### See Also

- [Strict Security Checks for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_strict_security_checks_managed_package.htm&release=264.0.0&type=5 "The Omnistudio strict security checks are part of the Runtime Strict Security setting. Runtime Strict Security checks apply to both the runtime and the Omnistudio designers.")
- [Turn On a Security Check for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_turn_on_security_check_managed_package.htm&release=264.0.0&type=5 "Where you set a flag depends on whether your org has an Omnistudio license and whether it uses the custom data model or the standard data model.")
- [Component Assessment Security Tool for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_security_tool_managed_package.htm&release=264.0.0&type=5 "Use the Omnistudio Component Assessment tool to find the Omnistudio components that need changes before you turn on the strict security checks. The tool generates an Omnistudio Component Assessment report that lists affected components and what to change.")