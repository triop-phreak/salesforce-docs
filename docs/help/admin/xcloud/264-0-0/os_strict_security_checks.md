---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd3e62fab9ce074cc3e32adffea55aaee3df7b210a3869c6749c774d27b99c6d
title: Omnistudio Strict Security Checks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_strict_security_checks.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_strict_security_checks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c563b612f407ca8f721aa4d2d06541ebcb3b203fee057dc5896626b449afe73f
description: The Omnistudio strict security checks are part of the Runtime Strict Security setting. The setting is off by default in Winter '27 because these checks can change how existing Omnistudio components behave. In Spring '27, Salesforce enforces this setting.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Strict Security Checks

The Omnistudio strict security checks are part of the Runtime Strict Security setting. The setting is off by default in Winter '27 because these checks can change how existing Omnistudio components behave. In Spring '27, Salesforce enforces this setting.

Test the checks in a sandbox before you turn them on in production. To turn them on, see [Turn On a Security Check for Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_turn_on_security_check.htm&release=264.0.0&type=5 "To turn on a security check that's off by default, create an Omni Interaction Configuration record for its setting.").

To find some of the Omniscripts, Integration Procedures, Data Mappers, and Flexcards that the checks affect, run the Omnistudio Component Assessment tool before you turn on the checks. The report doesn't find every issue, such as issues in custom code or issues that depend on runtime values. We recommend reviewing each check and testing in a sandbox. See [Omnistudio Component Assessment Security Tool](https://help.salesforce.com/s/articleView?id=xcloud.os_component_assessment_security_tool.htm&release=264.0.0&type=5 "Use the Omnistudio Component Assessment tool to find the Omnistudio components that need changes before you turn on the strict security checks. The tool generates an Omnistudio Component Assessment report that lists affected components and what to change.").

Some of the strict security checks that require your attention include:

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30465e68">Check</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30465e71">Flag</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30465e74">What the Check Enforces</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30465e77">Before You Turn It On</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30465e80">Component Assessment Support</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30465e84">Learn More</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e68 ">Secure Flexcard Web and REST data source callouts</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e71 "><code>RuntimeStrictSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e74 ">Flexcard Web and REST data sources call only hosts in Remote Site Settings,
            including redirect targets. Calls to other hosts, including other Salesforce orgs,
            return an Unauthorized endpoint message. Calls to the org's own domain work without a
            Remote Site Settings entry.</td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e77 ">Add each host that Web and REST data sources call, including redirect targets,
            to Remote Site Settings.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e80 ">Supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e84 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&amp;release=264.0.0&amp;type=5">Secure Flexcard and REST (Web) Data Source Queries and Callouts</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_configure_a_data_source_on_a_flexcard_35864.htm&amp;release=264.0.0&amp;type=5" title="Configure how to retrieve the data that a Flexcard shows. Pull it directly from Salesforce objects with Omnistudio Data Mappers, Salesforce Object Query Language (SOQL) queries, and Salesforce Object Search Language (SOSL) searches. You can also use an external source with REST methods. For complex business processes, use the Apex remote method or Integration Procedures. If needed, set different data sources for the child and parent Flexcards. Then, choose where to publish the Flexcard.">Set Up a Data Source on a Flexcard</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e68 ">Secure Flexcard SOQL queries</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e71 "><code>RuntimeStrictSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e74 ">Flexcard SOQL data sources accept merge fields only as values. Queries that use
            merge fields for field names, object names, operators, sort order, or subqueries
            return an error.</td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e77 ">Write field names, object names, operators, and subqueries directly in each
            query. To sort, pass the field and direction in one merge field, such as
            <code>Amount DESC</code>.
          </td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e80 ">Supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e84 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&amp;release=264.0.0&amp;type=5">Secure Flexcard SOQL Queries and Callouts</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_configure_a_data_source_on_a_flexcard_35864.htm&amp;release=264.0.0&amp;type=5" title="Configure how to retrieve the data that a Flexcard shows. Pull it directly from Salesforce objects with Omnistudio Data Mappers, Salesforce Object Query Language (SOQL) queries, and Salesforce Object Search Language (SOSL) searches. You can also use an external source with REST methods. For complex business processes, use the Apex remote method or Integration Procedures. If needed, set different data sources for the child and parent Flexcards. Then, choose where to publish the Flexcard.">Set Up a Data Source on a Flexcard</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e68 ">Omnistudio access for Integration Procedure actions</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e71 "><code>RuntimeStrictSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e74 ">Only users with Omnistudio access can see Integration Procedure actions when they
            create flows, and run them in flows and Agentforce.</td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e77 ">Give Omnistudio access to users who run flows and Agentforce actions that call
            Integration Procedure actions, and to users who create those flows.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e80 ">Not supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e84 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&amp;release=264.0.0&amp;type=5">Omnistudio Access Check for Integration Procedure Actions in Flow and Agentforce</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_invocation_from_salesforce_flow_55876.htm&amp;release=264.0.0&amp;type=5" title="To call an Integration Procedure from a Salesforce Flow, create a Salesforce Flow component by defining a class using the Salesforce Developer Console, as shown in the following example. Note that the class must have the @InvocableMethod annotation.">Integration Procedure Invocation from Salesforce Flow</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e68 ">Response size limit for HTTP Actions</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e71 "><code>RuntimeStrictSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e74 ">Integration Procedure HTTP Action responses can't be larger than the Apex callout
            size limit, before and after decompression. Larger responses return a
            <code>BAD_REQUEST</code> error.
          </td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e77 ">Find HTTP Actions whose responses can be larger than the Apex callout size limit
            after decompression.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e80 ">Not supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e84 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&amp;release=264.0.0&amp;type=5">Response Size Limit for Integration Procedure HTTP Actions</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_http_action_for_integration_procedures_53002.htm&amp;release=264.0.0&amp;type=5" title="The HTTP Action executes a REST call and returns its results to the Integration Procedure. The HTTP Action in Integration Procedures supports only getBody() for returning the response. Use Apex directly via a Remote Action to handle binary responses.">HTTP Action for Integration Procedures</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e68 ">Approved Named Credential Callouts</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e71 "><code>RuntimeSecurityUpdates</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e74 ">Omniscript HTTP Actions make only callouts that match a rule for the credential,
            method, and path in the <code>NamedCredentialCalloutAllowlist</code> setting for
            non-guest users or the <code>NamedCredentialGuestCalloutAllowlist</code> setting
            for guest users.</td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e77 ">Add a rule for each Named Credential callout to the allowlist settings for
            non-guest and guest users.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e80 ">Supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e84 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&amp;release=264.0.0&amp;type=5">Approved Named Credential Callouts for Omniscript HTTP Actions</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&amp;release=264.0.0&amp;type=5">Create Named Credential Callout Rules</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_http_action_12374.htm&amp;release=264.0.0&amp;type=5" title="With the HTTP Action, call internal and external web services from an Omniscript without coding or making Salesforce API calls. You can call an HTTP API that allows Apex, Named Credentials, SOAP/XML, or Web, and use the Omniscript's JSON as input.">Calling Web Services with the Omniscripts HTTP Action</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e68 ">Record access for the <code>DefaultOmniScriptTypeAheadLookup</code> Apex
            class</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e71 "><code>RuntimeStrictSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e74 ">The <code>DefaultOmniScriptTypeAheadLookup</code> Apex class searches only
            valid objects that the user can read. Results follow the user's sharing settings,
            object permissions, and field-level security.</td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e77 ">Give users, including guest users, Read access to the objects and fields that
            the Apex class queries.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e80 ">Supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e84 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&amp;release=264.0.0&amp;type=5">Record Access for DefaultOmniScriptTypeAheadLookup Apex Class</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_add_and_configure_a_type_ahead_block_15427.htm&amp;release=264.0.0&amp;type=5" title="In edit blocks, suggest possible entries as a user types in a field, as an autosuggest or autocomplete.">Add a Type Ahead Block in an Omniscript</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e68 ">User access for Knowledge</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e71 "><code>RuntimeStrictSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e74 ">Knowledge search and article display follow the user's object permissions,
            record access, and field-level security. Knowledge articles work only with the
            <code>Knowledge__kav</code> entity.
          </td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e77 ">Give users, including guest users, Read access to the Knowledge object and to the
            fields that Omniscripts display.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e80 ">Supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e84 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&amp;release=264.0.0&amp;type=5">User Access for Knowledge Search and Articles in Omniscripts</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_integrate_salesforce_knowledge_with_omniscript_9810.htm&amp;release=264.0.0&amp;type=5" title="Enable users to search and view Salesforce Knowledge Articles when using an Omniscript. Configure Omniscript Knowledge Options to search for articles based on static values and dynamic inputs from Omniscript fields, or a query from a simple search bar.">Integrate Salesforce Knowledge with Omniscript</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e68 ">Field validation and permission checks for Edit Blocks</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e71 "><code>RuntimeStrictSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e74 ">Edit Block record queries check the user's object, field, and sharing
            permissions. Users without Read access get an access denied error.</td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e77 ">Give Omniscript users Read access to the objects and fields that Edit Blocks
            use.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e80 ">Supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e84 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&amp;release=264.0.0&amp;type=5">Field Validation and Permission Check for Edit Blocks</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_configure_an_edit_block_14284.htm&amp;release=264.0.0&amp;type=5" title="Edit Blocks enable a user to add and edit multiple entries in a single array. For example, you can use an Edit Block to list and edit an Account's list of Contacts. Edit Blocks are repeatable blocks by default. Prefilling repeatable blocks with data is possible using an array format.">Configure an Edit Block in Omniscripts</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e68 ">Record access for PDF Actions</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e71 "><code>RuntimeStrictSecurity</code> and
            <code>RuntimeSecurityUpdates</code>
          </td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e74 ">PDF Actions check the user's access to the parent record. Adding or removing a
            PDF requires Read access to the parent record. PDF Actions that use
            <code>TEMP</code> as the parent record work as before.
          </td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e77 ">Give users, including guest users, Read access to the parent records where they
            add or remove PDFs.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e80 ">Supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e84 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&amp;release=264.0.0&amp;type=5">Record Access Checks for Omniscript PDF Actions</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_fill_a_pdf_from_omniscript_using_dataraptor_23204.htm&amp;type=5&amp;language=en_US" target="_blank">Add a PDF Action to an Omniscript</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e68 ">Object and field access for Data Mapper Load</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e71 "><code>RuntimeStrictSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e74 ">The Data Mapper Load checks the user's object access and field-level security
            before it creates or updates records. If the user doesn't have access to the object or
            to any mapped field, the Data Mapper Load fails with an error.</td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e77 ">Give users, including guest users, Create and Edit access to each object that the
            Data Mapper Load writes to, and Edit access to each mapped field.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e80 ">Not supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e84 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&amp;release=264.0.0&amp;type=5">Object and Field Access Checks for Data Mapper Load</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_security_for_dataraptors_and_integration_procedures_48147.htm&amp;release=264.0.0&amp;type=5" title="You can control access to Data Mappers and Integration Procedures using settings that reference Sharing Settings and Sharing Sets or Profiles and Permission Sets.">Security for Omnistudio Data Mappers and Integration Procedures</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e68 ">Required Permission for Data Mappers and Integration Procedures</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e71 "><code>RuntimeStrictSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e74 ">Data Mappers and Integration Procedures check the Required Permission every time
            they run, including as child components and before an Integration Procedure returns a
            cached response.</td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e77 ">Give users the Required Permission of each Data Mapper and Integration Procedure
            that has one.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e80 ">Supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e84 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&amp;release=264.0.0&amp;type=5">Required Permission Checks for Data Mappers and Integration Procedures</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_syntax_of_the_required_permission_property_56644.htm&amp;release=264.0.0&amp;type=5" title="Omnistudio Data Mappers and Integration Procedures have a Required Permission property, which determines who has runtime access. You can specify roles, profiles, permission sets, custom permissions, or any combination. If Required Permission is blank, any user can run the Data Mapper or Integration Procedure unless the DefaultRequiredPermission property is set.">Syntax of the Required Permission Property</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_cache_for_dataraptors_and_integration_procedures_54751.htm&amp;release=264.0.0&amp;type=5" title="Omnistudio offers multiple caching options to improve performance and minimize unnecessary data processing in Integration Procedures. The two primary user-configurable caching types are Org Cache and Session Cache, which are available in Integration Procedure designer. These caching mechanisms are part of the Salesforce Platform Cache and are implemented through Scale Cache in Omnistudio with standard runtime. Each serves a distinct purpose and comes with specific configuration considerations.">Improve Performance by Using Caching</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Check" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e68 ">Security options for Connect API calls</td>

          <td data-label="Flag" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e71 "><code>RuntimeStrictSecurity</code></td>

          <td data-label="What the Check Enforces" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e74 ">Connect API calls to Integration Procedures ignore the
            <code>ignoreMetadataPermissions</code> option. Connect API calls to Data Mappers
            ignore the <code>ignoreMetadataPermissions</code> and
            <code>withoutSharing</code> options.
          </td>

          <td data-label="Before You Turn It On" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e77 ">Find custom code that passes these options, and give users the access that they
            need.</td>

          <td data-label="Component Assessment Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e80 ">Not supported</td>

          <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d30465e84 ">
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&amp;release=264.0.0&amp;type=5">Secure Connect API Calls to Data Mappers and Integration Procedures</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_integration_procedure_invocation_from_apex_55724.htm&amp;release=264.0.0&amp;type=5" title="Starting with Summer’ 25, use the ConnectAPI.OmniDesignerConnect.integrationProcedureExecute(ipName, apexInput) Connect API for Integration Procedure calls from the IntegrationProcedureService Apex class. This Connect API removes the dependency on the managed package and provides up to 21% better performance for Integration Procedure calls from an Apex class compared to the previous method.">Integration Procedure Invocation from Apex</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_calls_from_apex_47779.htm&amp;release=264.0.0&amp;type=5" title="Starting with Summer’ 25, to call a Data Mapper from Apex, call the ConnectApi.OmniDesignerConnect.executeDataMapper(bundleName, apexInput) Connect API specifying the name of the Data Mapper and the input data that it requires. This API replaces the vlocity_ins.DRGlobal.processObjectsJSON() method. This Connect API removes the dependency on the managed package and provides up to 60% better performance for Data Mapper calls from an Apex class compared to the previous method.">Omnistudio Data Mapper Calls From Apex</a></p>
          </td>

        </tr>
      </tbody>
    </table>

## Plan Your Rollout

- Review the implementations and make sure that users have the access and permissions that the advanced security checks require.
- Turn on the `RuntimeEnhancedSecurity` and `RuntimeStrictSecurity` settings in a sandbox first, test your implementations, and turn on these settings in production.

- **[Secure Omnistudio Components with Strict Security Checks](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&release=264.0.0&type=5)**  
    Salesforce enhanced how Omnistudio components check user access, validate input, and connect to other systems.

#### See Also

- [Omnistudio Security Enforcement Levels for Runtime and Designers](https://help.salesforce.com/s/articleView?id=xcloud.os_security_enforcement_levels.htm&release=264.0.0&type=5 "Salesforce groups Omnistudio advanced security checks into two security settings. Both settings cover security checks that affect how components run and how they're built, so they apply to both the runtime and the designers.")
- [Secure Omnistudio Components with Strict Security Checks](https://help.salesforce.com/s/articleView?id=xcloud.os_secure_components_strict_security_checks.htm&release=264.0.0&type=5 "Salesforce enhanced how Omnistudio components check user access, validate input, and connect to other systems.")