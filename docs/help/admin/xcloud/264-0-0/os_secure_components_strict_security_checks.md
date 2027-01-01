---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42fa4712dbfc7eae9eda4ef9e50d9db1fccdd90f81c8ecb1d4f89ab7b2dc1a25
title: Secure Omnistudio Components with Strict Security Checks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_secure_components_strict_security_checks.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7463050ee868ce2b4ab20662d6de50817c71e5817f03163963118f6359b8ad3f
description: Salesforce enhanced how Omnistudio components check user access, validate input, and connect to other systems.
products:
  - Omnistudio
release: "264"
---
# Secure Omnistudio Components with Strict Security Checks

Salesforce enhanced how Omnistudio components check user access, validate input, and connect to other systems.

With the `RuntimeStrictSecurity` flag enabled, these checks apply to both the runtime and the Omnistudio designers. With the `DesignerStrictSecurity` flag enabled, the checks apply only to the designers. Both flags are off by default, so you can review each change, prepare your org, and turn them on when you're ready. Each section explains the purpose, the benefits, where the check applies, what to review, how to get ready, and the expected results.

## Approved Named Credential Callouts for Omniscript HTTP Actions

Salesforce enhanced Named Credential callouts from Omniscript HTTP Actions on the standard runtime. With the `RuntimeSecurityUpdates` flag turned on, Omniscript HTTP Actions make a callout only when it matches a rule in an allowlist setting.

- `NamedCredentialCalloutAllowlist`: Named Credential allowlist for non-guest users.
- `NamedCredentialGuestCalloutAllowlist`: Named Credential allowlist for guest users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note Salesforce enforces these security checks by default in Spring '27.

Each user type is checked against only their own list. To allow both guest and non-guest users to make a callout, add the rule to both settings.

A rule has three parts: the Named Credential, the HTTP method, and the path. For example, the rule `Partner_NC:GET:/accounts/*` allows `GET` callouts to `/accounts/123` through the `Partner_NC` credential. It doesn't allow `POST` callouts because the method doesn't match the allowlist. It doesn't allow `GET` callouts to `/accounts/123/notes` because the path doesn't match the allowlist.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note Use an asterisk (`*`) only to represent a merge field in the path. If you use `*` for anything else, the URL isn't secured. See [Use an Asterisk in a Rule Path](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&release=264.0.0&type=5).

A callout runs only when it meets all of these conditions. For example, for the rule `Partner_NC:GET:/accounts/*`, a `GET` callout to `/accounts/123` through `Partner_NC` runs. A POST callout doesn't run, and neither does a `GET` callout to `/accounts/123/notes`.

- Rule: The credential, method, and path match a rule in the user's allowlist setting. A credential name alone doesn't allow a callout. The credential set on the HTTP Action element doesn't allow one either. To write a rule, see [Write a Rule](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&release=264.0.0&type=5).
- Credential: The rule uses the API name of the Named Credential.
- Method: The method is `GET`, `POST`, `PUT`, `PATCH`, or `DELETE`.
- Path: The path is a relative path that starts with a single forward slash (`/`). The path is case-sensitive.

If the Omniscript configuration can't be read for the running user, the callout doesn't run. A callout that doesn't meet these conditions returns one of these errors.

- "Callout not allowed": The callout rule isn't in the user's allowlist setting.
- "Invalid named credential": The credential name isn't valid.
- "Invalid callout path": The path doesn't match the rule or isn't valid.
- "Invalid callout method": The method isn't supported or doesn't match the rule.

**Write a Rule**

1. From Setup, in the Quick Find box, enter Omni Interaction Configuration, and then select **Omni Interaction Configuration**.
2. Open the `NamedCredentialCalloutAllowlist` record for non-guest users or the `NamedCredentialGuestCalloutAllowlist` record for guest users. If the record doesn't exist, see [Create Named Credential Callout Rules](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&release=264.0.0&type=5).
3. In the **Value** field, enter the API name of the Named Credential, such as Partner\_NC.
4. Enter a colon (:), and then the HTTP method: GET, POST, PUT, PATCH, or DELETE.
5. Enter another colon, and then the relative path that starts with a forward slash (/). Use an asterisk only in place of a merge field.
6. To add more rules, enter a comma after the rule, and then write the next rule. For example, Partner\_NC:GET:/accounts/\*,Partner\_NC:POST:/cases. If your rules are longer than 255 characters, see [Allowlist Character Limit](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&release=264.0.0&type=5).
7. Save your changes.

**Use an Asterisk in a Rule Path**

In a rule path, an asterisk (`*`) stands in for a merge field, which is a value that changes with each callout, such as a record ID. For example, in `Partner_NC:GET:/accounts/*`, the `*` matches the ID in `/accounts/123`.

- An asterisk matches exactly one path segment. A segment is the text between two forward slashes (`/`).
- `Partner_NC:GET:/accounts/*` allows `GET /accounts/123`. It doesn't allow `GET /accounts/123/notes` because that path has an extra segment. To allow it, add the rule `Partner_NC:GET:/accounts/*/notes`.
- All other segments must match exactly, including case. The query string isn't matched.

In the method position, an asterisk means something different. It allows all five methods. For example, `Partner_NC:*:/cases` allows `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` on `/cases`.

**Where It Applies**

- All Omniscripts, including file-based Omniscripts.
- Omniscript HTTP Actions that use a Named Credential.
- Other callers of the Named Credential callout class, such as a Remote Action.
- Guest users and non-guest users.

**Allowlist Character Limit**

Each Value field holds up to 255 characters. If your rules are longer than 255 characters, create another allowlist with the same label plus a number, starting with `_2`.

- For non-guest users, enter NamedCredentialCalloutAllowlist\_2, and then NamedCredentialCalloutAllowlist\_3.
- For guest users, enter NamedCredentialGuestCalloutAllowlist\_2, and then NamedCredentialGuestCalloutAllowlist\_3.
- Each allowlist must be numbered separately.

**Getting Ready**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note We recommend that you use the new Named Credentials.

1. List the Named Credential callouts that your Omniscripts make. For each one, note the HTTP method, the relative path, and whether it runs for non-guest users, guest users, or both.
2. From Setup, in the Quick Find box, enter Omni Interaction Configuration, and then select **Omni Interaction Configuration**.
3. Open the `NamedCredentialCalloutAllowlist` record, or create it if it doesn't exist. Add a rule for each callout that non-guest users run. Use the narrowest method and path. See [Create Named Credential Callout Rules](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&release=264.0.0&type=5).
4. Open the `NamedCredentialGuestCalloutAllowlist` record, or create it if it doesn't exist. Add a rule for each callout that guest users run. A callout that both user types run needs a rule in both records.
5. Turn on `RuntimeSecurityUpdates` in a sandbox. Run the Omniscripts that use a Named Credential HTTP Action as a non-guest user and as a guest user, and then turn it on in production.

**Component Assessment Support**

For this security enhancement, the Omnistudio Component Assessment report can help you find:

- Omniscripts with HTTP Actions that have Named Credentials.

Find the users who use such components and provide the right access.

## Create Named Credential Callout Rules

To approve Named Credential callouts, create Omni Interaction Configuration records for the rules.

**Rule Format**

Each rule has the format `Credential:METHOD:/path/pattern`.

- `Credential`: The API name of the Named Credential, for example `Partner_NC`.
- `METHOD`: `GET`, `POST`, `PUT`, `PATCH`, or `DELETE`. Use an asterisk (`*`) to allow all five.
- `Path`: The path that starts with a forward slash (`/`). In a path, an asterisk (`*`) matches exactly one path segment. All other segments must match exactly. The query string isn't matched.

**Examples**

- `Partner_NC:GET:/accounts/*` allows `GET /accounts/123`, but not `GET /accounts/123/notes`.
- `Partner_NC:POST:/cases` allows `POST /cases` only.
- `Partner_NC:*:/cases` allows all five methods on `/cases`.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_important.png)

Important Use the narrowest method and path that each callout needs. Avoid rules that allow every method, such as `MyNC:*:/accounts/*`. Use a rule such as `MyNC:GET:/accounts/*` instead.

Use `NamedCredentialCalloutAllowlist` for non-guest users and `NamedCredentialGuestCalloutAllowlist` for guest users. Each user is checked against only their own list. To allow both, add the rule to both settings.

**Create the Setting**

1. From Setup, in the Quick Find box, enter Omni Interaction Configuration, and then select **Omni Interaction Configuration**.
2. Click **New Omni Interaction Configuration**.
3. In the Label field, enter NamedCredentialCalloutAllowlist or NamedCredentialGuestCalloutAllowlist. The Name field is auto-populated from the label.
4. In the Value field, enter your rules, separated by commas. For example, enter Partner\_NC:GET:/accounts/\*,Partner\_NC:POST:/cases. Paths can't contain commas.
5. Save your changes.

Plain credential names, the previous format, no longer allow any callouts. Replace them with rules.

**Add More Rules After the 255-Character Limit**

Each Value field holds up to 255 characters. If your rules are longer, create more records with the same label plus a number, starting with `_2`. For example, enter NamedCredentialCalloutAllowlist\_2, and then NamedCredentialCalloutAllowlist\_3. Don't skip a number. Salesforce reads the records in order and stops at the first number that doesn't exist. See [Allowlist Character Limit](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&release=264.0.0&type=5).

## Record Access Checks for Omniscript PDF Actions

Salesforce enhanced Omniscript PDF Actions on the standard runtime. With the `RuntimeStrictSecurity` flag turned on, PDF Actions check the user's access to the parent record.

- Adding a PDF to a parent record requires Read access to the parent record.
- Removing a PDF attachment requires Read access to the parent record.
- PDF Actions configured with `TEMP` as a parent record work as before.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note Salesforce further refined the record access checks for Omniscript PDF Actions as part of the `RuntimeSecurityUpdates` flag. If your users already have the required access to parent records, no additional action is needed.

**Where It Applies**

- Omniscript PDF Actions.

**What to Review**

- Users who run PDF Actions, and their Read access to each parent record.
- All users, including guest users, who add or remove PDFs on parent records that they can't read.

**Getting Ready**

1. Confirm that users have Read access on the parent records where they add or remove files, and Delete access where they remove the parent record.
2. Provide the required access, turn on `RuntimeStrictSecurity` and `RuntimeSecurityUpdates` in a sandbox, and then turn them on in production.

**Component Assessment Support**

The Omnistudio Component Assessment report finds these components.

- PDF Actions configured with a parent record ID, where users need Read access to the object and record.

Find the users who use such components and provide the right access.

**Next Steps**

- Give users, including guest users, Read access to the reported parent objects and records.

## Secure Flexcard and REST (Web) Data Source Queries and Callouts

Salesforce tightened security on Flexcard data sources on the standard runtime. With the `RuntimeStrictSecurity` flag enabled, Web and REST data sources call only approved hosts.

**How Flexcard and REST (Web) Data Sources Work with the Flag Enabled**

With the `RuntimeStrictSecurity` flag enabled, Flexcard data sources handle merge fields and callouts in these ways.

REST (Web) data sources can only call hosts listed in Remote Site Settings. Calls to other hosts, including other Salesforce orgs, return an unauthorized endpoint message. Calls to the same org's domain work as expected even when the domain isn't in Remote Site Settings.

**Where It Applies**

- Flexcard Web data sources, including redirects.
- Flexcard REST data sources.
- Flexcards at runtime and in designer preview.

**What to Review**

- Web data sources that call hosts that aren't in Remote Site Settings, including redirect targets.
- REST data sources that call a domain other than the org's own domain.
- Endpoints that redirect a POST request and expect the body to follow the redirect.

**Getting Ready**

1. Add every host that a Web or REST data source calls, including redirect targets, to Remote Site Settings. See [Configure Remote Site Settings](https://help.salesforce.com/s/articleView?id=xcloud.configuring_remoteproxy.htm&type=5&language=en_US).
2. Add all required data source calls to Remote Site Settings for relevant Flexcards, enable the `RuntimeStrictSecurity` flag in a sandbox, and test the Flexcards. Then enable the flag in production.

**Component Assessment Support**

The Omnistudio Component Assessment report finds these components.

- Flexcard Web and REST data sources whose endpoint isn't allowed by a Remote Site Setting.

Find the users who use such components and provide the right access.

**Next Steps**

- Add each host in the report to Remote Site Settings.
- Check redirect targets and endpoints built from merge fields, and add those hosts too.

## Secure Flexcard SOQL Queries and Callouts

With the `RuntimeStrictSecurity` flag enabled, Salesforce tightened security on Flexcard SOQL data sources on the standard runtime.

**What to Review**

Check for queries with object names added dynamically in the query. These queries fail with an error when the flag is on.

Some of the usage examples that fail after this flag is enabled include:

- Field names passed in the query dynamically: `SELECT {fields} FROM Account` fails with an error. Instead, list the fields in the query.
- Object names passed in the query dynamically: `SELECT Id, Name FROM {objectName}` fails with an error. Instead, specify the object names in the query.
- Sorting data: `ORDER BY {field} {direction}` fails. Don't pass multiple merge fields to sort. Instead, use one merge field, such as `ORDER BY {field direction}`. For example, pass `Amount DESC` as a single merge field.
- An operator passed in the query dynamically: `WHERE Amount {operator} 100`, with the value `>=`, fails with an error. Instead, write the operator in the query, such as `WHERE Amount >= 100`.
- A field name passed in the condition dynamically: `WHERE {field name}>=100` fails with an error. Instead, pass the field name in the condition clause, such as `WHERE Amount>=100`.
- A subquery passed dynamically: `WHERE Id IN ({subquery})` fails. Instead, make the subquery part of the main query.

**Getting Ready**

1. Make sure that the SOQL queries that you run follow the recommended syntax.
2. Enable the `RuntimeStrictSecurity` flag and run the SOQL queries in a sandbox, and test each implementation. Then enable the flag in production.

**Component Assessment Support**

The Omnistudio Component Assessment report finds these components.

- SOQL data sources that have a merge field inside the `SELECT` or `ORDER BY` clause.

Find the users who use such components and provide the right access.

**Next Steps**

- Rewrite each reported query as described in What to Review.
- Check the other clauses of queries that use merge fields.

## Omnistudio Access Check for Integration Procedure Actions in Flow and Agentforce

Salesforce enhanced Integration Procedure actions on the standard runtime. With the `RuntimeStrictSecurity` flag enabled, Integration Procedure actions in flows and Agentforce check the user's Omnistudio access.

- Users with Omnistudio access see Integration Procedure actions and run them as before.
- Users without Omnistudio access don't see Integration Procedure actions when they create flows, and Integration Procedure actions in flows and Agentforce don't run for them.

**Where It Applies**

- Integration Procedure actions in flows.
- Integration Procedure actions in Agentforce.
- Creating flows that use Integration Procedure actions.

**What to Review**

- Users who run flows or Agentforce actions that call Integration Procedure actions.
- Users who create flows with Integration Procedure actions.

**Getting Ready**

1. Identify the flows and Agentforce actions that call Integration Procedure actions, and the users who run and create them.
2. Give those users Omnistudio access. See [Omnistudio Permission Sets](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_permission_sets_licenses_std.htm&release=264.0.0&type=5 "Grant permissions to administrators to create and manage Omnistudio objects, such as Flexcards, Omniscripts, Integration Procedures, and Omnistudio Data Mappers. Grant consumers permission to view only Omniscript objects.").
3. Enable the `RuntimeStrictSecurity` flag in a sandbox, and test each flow and Agentforce action. Then enable the flag in production.

## Response Size Limit for Integration Procedure HTTP Actions

Salesforce enhanced Integration Procedure HTTP Actions on the standard runtime. With the `RuntimeStrictSecurity` flag turned on, a response to an Integration Procedure HTTP Action callout can't be larger than the Apex callout size limit, both before and after decompression. A larger response returns a `BAD_REQUEST` error with a "limit exceeded" message. For information about the Apex callout limit, see [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html).

**Where It Applies**

Integration Procedure HTTP Actions that call external endpoints, especially endpoints that return compressed (gzip) responses.

**What to Review**

HTTP Actions whose responses are larger than the Apex callout size limit after decompression.

**Getting Ready**

1. Find the HTTP Actions whose responses can be larger than the Apex callout size limit after decompression.
2. Turn on `RuntimeStrictSecurity` in a sandbox, test those Integration Procedures, and then turn it on in production.

## Record Access for DefaultOmniScriptTypeAheadLookup Apex Class

Salesforce tightened security for the `DefaultOmniScriptTypeAheadLookup` Apex class. This Apex class can be used directly in Remote Actions or through Type Ahead Blocks in an Omniscript. With the `RuntimeStrictSecurity` flag turned on, this Apex class searches only valid objects that the user can read. Results follow the user's sharing settings, object permissions, and field-level security.

**Where It Applies**

- Any implementation where the `DefaultOmniScriptTypeAheadLookup` Apex class is used inside a Remote Action.

**What to Review**

- Users who run `DefaultOmniScriptTypeAheadLookup`, and their Read access to the objects and fields that the class queries.
- For guest users, give the required access through sharing settings.

**Getting Ready**

Provide the required access, and turn on `RuntimeStrictSecurity` in a sandbox. Test your affected workflows for all relevant users, and then turn on the flag in production.

**Component Assessment Support**

The Omnistudio Component Assessment report finds these components.

- Read access on the configured object.
- Read access on the name and address fields.
- Remote Actions in Omniscripts and Integration Procedures that use the `DefaultOmniScriptTypeAheadLookup` Apex class.

Find the users who use such components and provide the right access.

**Next Steps**

- Run the Omnistudio Component Assessment tool. See [Run the Omnistudio Component Assessment Tool](https://help.salesforce.com/s/articleView?id=xcloud.os_run_component_assessment_tool.htm&release=264.0.0&type=5 "Run the Omnistudio Component Assessment tool to find the Omniscripts, Integration Procedures, Flexcards, and Data Mappers that the strict security checks affect.").
- Provide Read access to the configured object.

## User Access for Knowledge Search and Articles in Omniscripts

Salesforce enhanced user access to Knowledge articles in Omniscripts on the standard runtime. With the `RuntimeStrictSecurity` flag turned on, Knowledge search and article display follow the user's object permissions, record access, and field-level security.

- Knowledge articles work only with the entity name, `Knowledge__kav`. Users without access to `Knowledge__kav` can't see Knowledge articles in Omniscripts.
- To show Knowledge articles to guest users, give guest users access to `Knowledge__kav`.

**Where It Applies**

- The built-in Omniscript Knowledge component, for search and article display.
- Custom Remote Actions, Integration Procedures, and Apex code that call the Omniscript Knowledge integration.
- Only if your Omniscript uses Knowledge articles.

**What to Review**

- User access to the Knowledge object and to every field that Omniscripts display, such as Title, Summary, and custom body fields.
- If a guest user accesses the Knowledge article, give the guest user access to the `Knowledge__kav` entity.

**Getting Ready**

1. Give users Read access on the Knowledge object and on the fields that Omniscripts display, and confirm data category visibility.
2. Turn on `RuntimeStrictSecurity` in a sandbox, test Knowledge search and article display after providing any required access, and then turn it on in production.

**Component Assessment Support**

The Omnistudio Component Assessment report finds these components:

- Knowledge actions within Omniscripts whose search object isn't `Knowledge__kav`.
- The Knowledge fields that users need Read access to for search and article display.

Find the users who use such components and provide the right access.

**Next Steps**

- Give users Read access to the reported objects and fields.
- Update the reported Knowledge action settings.

## Field Validation and Permission Check for Edit Blocks

Salesforce enhanced how Omniscript Edit Blocks query records on the standard runtime.

With the `RuntimeStrictSecurity` flag turned on, Edit Block record queries check the user's object, field, and sharing permissions.

**Where It Applies**

- Omniscript Edit Blocks that use the `DefaultOmniScriptEditBlock` Remote Action.

**What to Review**

- Users who use such Edit Blocks but don't have Read access to the objects and fields that the Edit Blocks use. With the flag turned on, these users get an access denied error.

**Getting Ready**

1. Confirm that Omniscript users have Read access to the objects and fields that the Edit Blocks use.
2. Turn on `RuntimeStrictSecurity` in a sandbox, test your Edit Blocks, and then turn on the flag in production.

**Component Assessment Support**

The Omnistudio Component Assessment report finds these components.

- Edit Blocks with mapped fields that users need Read access to.

Find the users who use such components and provide the right access.

**Next Steps**

- Give Omniscript users Read access to the reported fields.

## Object and Field Access Checks for Data Mapper Load

Salesforce enhanced how Data Mapper Load runs on the standard runtime. With the `RuntimeStrictSecurity` flag turned on, the Data Mapper Load checks the user's object access and field-level security before it creates or updates records.

If the user doesn't have access to the object, or to any one of the fields that the Data Mapper Load maps, the Data Mapper Load fails with an error.

**Where It Applies**

- Data Mapper Load.

**What to Review**

- The objects that each Data Mapper Load creates or updates records in, and the fields that it maps.
- The users who run the Data Mapper Loads, including guest users and Experience Cloud site users.

**Getting Ready**

1. In the profiles or permission sets of these users, grant Create and Edit access to each object that the Data Mapper Load writes to, and Edit access to each mapped field. For guest users, update the guest user profile.
2. Turn on `RuntimeStrictSecurity` in a sandbox. Test your Data Mapper Load, and then turn on the flag in production.

## Required Permission Checks for Data Mappers and Integration Procedures

Salesforce enhanced how Data Mappers and Integration Procedures check the Required Permission property on the standard runtime. The Required Permission property sets who can run a Data Mapper or Integration Procedure based on roles, profiles, permission sets, or custom permissions. With the `RuntimeStrictSecurity` flag turned on, Data Mappers and Integration Procedures check the Required Permission every time they run.

- The check also applies to child Data Mappers and Integration Procedures that another Omnistudio component calls.
- Integration Procedures check the Required Permission before they return a cached response.
- Users without the Required Permission get an error.

**Where It Applies**

- Data Mappers and Integration Procedures that are called directly through APIs, flows, and Remote Actions.
- Child Data Mappers and Integration Procedures that are called from an Integration Procedure, Omniscript, or Flexcard.

**What to Review**

- Data Mappers and Integration Procedures that have a Required Permission, especially ones that other components call or that use response caching.

**Getting Ready**

1. Find the Required Permission of each affected Data Mapper and Integration Procedure.
2. Make sure that the users who run these components have the roles, profiles, permission sets, or custom permissions that each Required Permission specifies.
3. Turn on `RuntimeStrictSecurity` in a sandbox. Test the components that call these Data Mappers and Integration Procedures as internal, Experience Cloud, and guest users, and then turn on the flag in production.

## Secure Connect API Calls to Data Mappers and Integration Procedures

Salesforce enhanced how Connect APIs run Data Mappers and Integration Procedures on the standard runtime. With the `RuntimeStrictSecurity` flag turned on, Connect API calls ignore the options that can bypass security checks.

- Integration Procedures ignore the `ignoreMetadataPermissions` option.
- Data Mappers ignore the `ignoreMetadataPermissions` and `withoutSharing` options.

**Where It Applies**

- Data Mappers and Integration Procedures that are called through Connect APIs, either directly from Apex or through Remote Actions from another Omnistudio component.

**What to Review**

- Custom code that calls Data Mappers or Integration Procedures through Connect APIs with the `ignoreMetadataPermissions` or `withoutSharing` option.

**Getting Ready**

1. Make sure that the users who run these Data Mappers and Integration Procedures have the Required Permission and the sharing access that they need.
2. Turn on `RuntimeStrictSecurity` in a sandbox. Test the Data Mappers and Integration Procedures as internal, Experience Cloud, and guest users, and then turn on the flag in production.

- **[Omnistudio Component Assessment Security Tool](https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_security_tool.htm&release=264.0.0&type=5)**  
    Use the Omnistudio Component Assessment tool to find the Omnistudio components that need changes before you turn on the strict security checks. The tool generates an Omnistudio Component Assessment report that lists affected components and what to change.

#### See Also

- [Omnistudio Strict Security Checks](https://help.salesforce.com/s/articleView?id=xcloud.os_strict_security_checks.htm&release=264.0.0&type=5 "The Omnistudio strict security checks are part of the Runtime Strict Security setting. The setting is off by default in Winter '27 because these checks can change how existing Omnistudio components behave. In Spring '27, Salesforce enforces this setting.")
- [Turn On a Security Check for Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_turn_on_security_check.htm&release=264.0.0&type=5 "To turn on a security check that's off by default, create an Omni Interaction Configuration record for its setting.")
- [Omnistudio Component Assessment Security Tool](https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_security_tool.htm&release=264.0.0&type=5 "Use the Omnistudio Component Assessment tool to find the Omnistudio components that need changes before you turn on the strict security checks. The tool generates an Omnistudio Component Assessment report that lists affected components and what to change.")