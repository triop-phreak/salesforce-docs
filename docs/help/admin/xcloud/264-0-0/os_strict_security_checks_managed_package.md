---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78e919d29dda38c22b0fdfb03d735400f288cb37f25df42d228679774c16aec5
title: Strict Security Checks for Omnistudio for Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_strict_security_checks_managed_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_strict_security_checks_managed_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a87f915851cbf4b4d59293b0173a2c85ee62c287c12a3c57d2687df8f3fdb34
description: The Omnistudio strict security checks are part of the Runtime Strict Security setting. Runtime Strict Security checks apply to both the runtime and the Omnistudio designers.
products:
  - Omnistudio
release: "264"
---
# Strict Security Checks for Omnistudio for Managed Packages

The Omnistudio strict security checks are part of the Runtime Strict Security setting. Runtime Strict Security checks apply to both the runtime and the Omnistudio designers.

The setting is off by default in Winter '27 because the checks can change how existing Omnistudio components behave or what designers can see and do. Installing the package update doesn't turn them on. Test them in a sandbox before you turn them on in production. In Spring '27, Salesforce enforces this setting.

To turn them on, see [Turn On a Security Check for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_turn_on_security_check_managed_package.htm&release=264.0.0&type=5 "Where you set a flag depends on whether your org has an Omnistudio license and whether it uses the custom data model or the standard data model.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:13.793103448275861%">
        <col style="width:11.49425287356322%">
        <col style="width:22.98850574712644%">
        <col style="width:22.98850574712644%">
        <col style="width:11.49425287356322%">
        <col style="width:17.24137931034483%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354270e58">Check</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354270e61">Flag</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354270e64">What the Check Enforces</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354270e67">Before You Turn It On</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354270e70">Component Assessment Support</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354270e74">Learn More</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e58 ">License check for Omnistudio REST endpoints</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e61 "><code>RuntimeStrictSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e64 ">The Generic Invoke, Integration Procedure, Data Mapper, and DataPack REST
            endpoints check that each authenticated caller has an Omnistudio permission set
            license before the request runs. Callers without a qualifying license get HTTP 403.
            Guest users don't need a license for this check.</td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e67 ">Assign an Omnistudio, Omnistudio User, or Omnistudio Runtime for Communities
            permission set license to each internal or Experience Cloud user that calls these
            endpoints.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e70 ">Not supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e74 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&amp;release=264.0.0&amp;type=5">License Check for Omnistudio REST Endpoints</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_connected_app_for_omniout.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, enable the external connection to interact with Salesforce by configuring a Connected App in Salesforce. Create a Connected App to make external calls from OmniOut. Connected Apps provide OmniOut with an access token that enables proxies and login authentication to work.">Create a Connected App for OmniOut (Managed Package)</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e58 ">Approved Named Credentials</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e61 "><code>RuntimeStrictSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e64 ">Omniscript HTTP Actions call only the Named Credentials that are set on an HTTP
            Action in an active Omniscript or listed in the
            <code>NamedCredentialCalloutAllowlist</code> setting. Unsupported REST paths and
            HTTP methods return an error. Query parameters are URL-encoded.
          </td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e67 ">Add Named Credentials that aren't set on an HTTP Action in an active Omniscript
            to the <code>NamedCredentialCalloutAllowlist</code> setting. Replace full URLs in
            REST Path with relative paths. Remove any encoding that HTTP Actions already apply to
            query parameters.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e70 ">Supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e74 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&amp;release=264.0.0&amp;type=5">Approved Named Credentials for Omniscript HTTP Actions</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&amp;release=264.0.0&amp;type=5">Create a Named Credential Allowlist</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_http_action.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, call internal and external web services from Omniscript without coding or making Salesforce API calls using the HTTP Action.">HTTP Action (Managed Package)</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e58 ">Approved destinations for Flexcard REST data sources</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e61 "><code>RuntimeStrictSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e64 ">Flexcard and Vlocity Card Web REST data sources call only the https origins in
            the <code>OmnistudioWebEndpointsAllowlist</code> setting. Named Credential REST
            data sources run only with the Named Credentials in the
            <code>NamedCredentialCalloutAllowlist</code> setting.
          </td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e67 ">Add each https origin and Named Credential that your cards use to the allowlist
            settings. Make sure that <strong class="uicontrol">Disable Datasource REST</strong> is deselected
            in the Card Framework Configuration custom setting.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e70 ">Supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e74 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&amp;release=264.0.0&amp;type=5">Approved Destinations for Flexcard REST Data Sources</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&amp;release=264.0.0&amp;type=5">Create a Web Endpoint Allowlist</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&amp;release=264.0.0&amp;type=5">Create a Named Credential Allowlist</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_configure_a_data_source_on_a_flexcard.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, configure a data source on a Flexcard to retrieve data from a Salesforce object or an external database. A Child Flexcard can have a data source independent of the parent Flexcard or use the data source from the parent Flexcard.">Configure a Data Source on a Flexcard (Managed Package)</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e58 ">User mode for Vlocity Card Query and Search data sources</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e61 "><code>RuntimeStrictSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e64 ">Vlocity Card (Angular) Query and Search data sources run in user mode for every
            user. Setup, audit, and identity objects are blocked for every user, including admins.
            Queries that can't be fully checked are rejected. Guest and community users also need
            the queried objects in the <code>OmniStudioGuestAllowedObjects</code>
            setting.</td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e67 ">Give card users Read access to the queried objects and fields, and add the
            objects to the <code>OmniStudioGuestAllowedObjects</code> setting for Experience
            Cloud cards. Replace queries on setup, audit, and identity objects. Remove table
            aliases from SOQL queries, and add a <code>RETURNING</code> clause to SOSL
            searches.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e70 ">Supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e74 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&amp;release=264.0.0&amp;type=5">Secure Query and Search Data Sources in Vlocity Cards (Angular)</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_configuring_data_sources_for_cards_components.htm&amp;release=264.0.0&amp;type=5" title="For the managed package runtime, configure a data source on a card, layout, or flyout to retrieve data from a Salesforce object or an external database. Display the returned data on cards in a layout or flyout.">Configuring Data Sources for Cards Components (Managed Package)</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e58 ">Parent record access for Omniscript File, Image, and PDF elements</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e61 "><code>RuntimeStrictSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e64 ">Omniscript File and Image elements and the PDF action check the user's access to
            the parent record of a file before they upload, show, or remove the file. Flexcards
            aren't affected.</td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e67 ">Give users who run these Omniscripts, including guest users, Edit access to
            upload, Read access to view, and Delete access to remove files on the parent record's
            object, along with sharing access to the parent records.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e70 ">Not supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e74 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&amp;release=264.0.0&amp;type=5">Parent Record Access for Omniscript File, Image, and PDF Elements</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e58 ">Apex class access for remote actions that use continuation</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e61 "><code>RuntimeStrictSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e64 ">Omnistudio checks that the user has access to the Apex class that a remote
            action calls with continuation.</td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e67 ">Grant Apex Class Access to each target class in the profiles or permission sets
            of the users who run these components, including the guest user profile.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e70 ">Not supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e74 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&amp;release=264.0.0&amp;type=5">Apex Class Access for Remote Actions That Use Continuation</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e58 ">Object and field access for Data Mapper Load</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e61 "><code>RuntimeStrictSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e64 ">The Data Mapper Load checks the user's object access and field-level security
            before it creates or updates records. If the user doesn't have access to the object or
            to any mapped field, the Data Mapper Load fails with an error.</td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e67 ">Give users, including guest users, Create and Edit access to each object that the
            Data Mapper Load writes to, and Edit access to each mapped field.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e70 ">Not supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e74 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&amp;release=264.0.0&amp;type=5">Object and Field Access Checks for Data Mapper Load</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e58 ">Trusted messages for the OmniAnalytics tracking manager</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e61 "><code>RuntimeEnhancedSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e64 ">The tracking manager processes only messages from the Omnistudio tracking manager
            component on your org's Salesforce domain, and loads only HTTPS vendor scripts. Other
            messages are ignored.</td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e67 ">Make sure that each script URL in a Vlocity Web Tracking Configuration uses HTTPS, and
            that custom code sends events through the <code>oaTrackingManager</code>
            component.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e70 ">Not supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d354270e74 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&amp;release=264.0.0&amp;type=5">Use HTTPS Script URLs for External Tracking</a></p>
          </td>

        </tr>
      </tbody>
    </table>

## Plan Your Rollout

- Run the Omnistudio Component Assessment tool to find the components that the checks affect. See [Component Assessment Security Tool for Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_security_tool_managed_package.htm&release=264.0.0&type=5 "Use the Omnistudio Component Assessment tool to find the Omnistudio components that need changes before you turn on the strict security checks. The tool generates an Omnistudio Component Assessment report that lists affected components and what to change.").
- Installing the package update doesn't turn on the checks that are off by default. Turn them on after you test.
- Turn on the setting in a sandbox first. Test as an admin, an internal user without admin rights, an Experience Cloud user, and a guest user, and then turn it on in production.
- Correctly configured components keep working. Most adjustments are permission grants, license assignments, allowlist entries, or small configuration updates.
- Keep the setting on after you validate. Turning it off removes the protection.

For more information, see [Secure Components with Strict Security Checks in Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&release=264.0.0&type=5 "Salesforce enhanced how Omnistudio for Managed Packages checks user access, validates input, and connects to other systems.").

- **[Secure Components with Strict Security Checks in Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&release=264.0.0&type=5)**  
    Salesforce enhanced how Omnistudio for Managed Packages checks user access, validates input, and connects to other systems.

#### See Also

- [Security Enforcement Levels for Runtime and Designers in Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_security_enforcement_levels_managed_package.htm&release=264.0.0&type=5 "Salesforce groups Omnistudio for Managed Packages advanced security checks into two security settings. Both settings cover checks that affect how components run and how they're built, so they apply to both the runtime and the designers.")
- [Secure Components with Strict Security Checks in Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks_managed_package.htm&release=264.0.0&type=5 "Salesforce enhanced how Omnistudio for Managed Packages checks user access, validates input, and connects to other systems.")