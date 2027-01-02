---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9fb25dd13095b89d2f8a7f36823b0eaa660ebd7cf36df721d0fa921fcaa13f6b
title: Configure Tableau Server for OpenID Connect
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/openid_auth_server_config.md
canonical_url: https://help.tableau.com/current/server/en-gb/openid_auth_server_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5641dfce2f2837b42860219ae916e23ecc8291bdbc55bd28d0e854105861f870
description: Configure Tableau Cloud or TCM to use OpenID Connect for single sign-on.
---
[Skip to main content](#main-content)

# Configure Tableau Server for OpenID Connect

This topic describes how to configure Tableau Server to use OpenID Connect (OIDC) for single-sign on (SSO). This is one step in a multi-step process. The following topics provide information about configuring and using OIDC with Tableau Server.

1. [OpenID Connect](https://help.tableau.com/current/server/en-gb/openid_auth.htm) Overview
2. [Configure the Identity Provider for OpenID Connect](https://help.tableau.com/current/server/en-gb/openid_auth_idp_config.htm)
3. Configure Tableau Server for OpenID Connect (you are here)
4. [Signing In to Tableau Server Using OpenID Connect](https://help.tableau.com/current/server/en-gb/openid_auth_signing_in.htm)

**Notes:**

- Before you perform the steps described here, you must configure the OpenID identity provider (IdP) as described in [Configure the Identity Provider for OpenID Connect](https://help.tableau.com/current/server/en-gb/openid_auth_idp_config.htm).
- The procedures described in this topic might apply to OIDC authentication configured with identity pools. However, first follow [Provision and Authenticate Users Using Identity Pools](https://help.tableau.com/current/server/en-gb/identity_pools.htm) and refer back to this topic if necessary.
- The Tableau REST API and tabcmd do not support OIDC single-sign (SSO). To use [tabcmd](https://help.tableau.com/current/server/en-gb/tabcmd.htm) or the [REST API](https://help.tableau.com/current/api/rest_api/en-gb/help.htm "Opens REST API help in a new tab"), users must sign in to Tableau Server using a TableauID account.

1. Open TSM in a browser:
    
    https://<tsm-computer-name>:8850. For more information, see [Sign in to Tableau Services Manager Web UI](https://help.tableau.com/current/server/en-gb/sign_in_tsm.htm).
2. On the CONFIGURATION tab, select User Identity & Access > Authentication Method.
3. Under Authentication Method, select OpenID Connect in the drop-down menu.
4. Under OpenID Connect, select Enable OpenID authentication for the server.
5. Enter the OpenID configuration information for your organisation:
    
    ![Image of an OpenID Connect configuration in TSM](/tableau/current/en-gb/server/en-gb/Img/tsm_ui_oidc.png)
    
    **Notes:**
    
    - For **Step 3:** If your provider relies on a configuration file hosted on the local computer (rather than a file hosted at a public URL), you can specify the file with the [tsm authentication openid <commands>](https://help.tableau.com/current/server/en-gb/cli_authentication_tsm.htm#TSMOIDC). Use the `--metadata-file <file_path>` option to specify a local IdP configuration file.
    - For **Step 4:** Beginning in Tableau Server 2025.3, you can enable single logout (SLO) and specify a URL to redirect your users to after being signed out.
    - For Step 5: Beginning in Tableau Server 2026.2, you can enable user attributes and its functions as part of the OIDC authentication workflow. For more information, see [User attributes in OIDC claims](https://help.tableau.com/current/server/en-gb/openid_auth.htm#user_attributes).
6. Click Save Pending Changes after you've entered your configuration information.
7. Click Pending Changes at the top of the page:
    
    ![Tableau Server Manager toolbar indicating that there are pending changes.](/tableau/current/en-gb/server/en-gb/Img/tsm-ui-pending-changes-btn.png)
8. Click Apply Changes and Restart.

The procedure in this section describes how to use TSM command line interface to configure OpenID Connect. You can also use a configuration file for the initial configuration of OpenID Connect. See [openIDSettings Entity](https://help.tableau.com/current/server/en-gb/entity_openid.htm).

1. Use the `configure` command of [tsm authentication openid <commands>](https://help.tableau.com/current/server/en-gb/cli_authentication_tsm.htm#TSMOIDC) to set the following required options:
    
    - `--client-id <id>`: Specifies the provider client ID that your IdP has assigned to your application. For example, `“xxxkjwdlnaoiloadjkwha"`.
    
    - `--client-secret <secret>`: Specifies the provider client secret. This is a token that is used by Tableau to verify the authenticity of the response from the IdP. This value is a secret and should be kept securely. For example, `“xxxhfkjaw72123="`.
    
    - `--config-url <url>` or `--metadata-file <file_path>`: Specifies location of provider configuration json file. If the provider hosts a public JSON discovery file, then use `--config-url`. Otherwise, specify a path on the local computer and file name for `--metadata-file` instead.
    
    - `--return-url <url>`: The URL of your server. This is typically the public name of your server, such as `"http://example.tableau.com"`.
    
    For example, run the command:
    
    `tsm authentication openid configure --client-id “xxxkjwdlnaoiloadjkwha" --client-secret “xxxhfkjaw72123=" --config-url "https://example.com/openid-configuration" --return-url "http://tableau.example.com"`
    
    **Note:** 
    
    - There are additional, optional configurations that you can set for Open ID Connect using [openIDSettings Entity](https://help.tableau.com/current/server/en-gb/entity_openid.htm). Alternatively, you can use [tsm authentication openid <commands>](https://help.tableau.com/current/server/en-gb/cli_authentication_tsm.htm#TSMOIDC). In addition, if you need to configure IdP claim mapping, see [Options for openid map-claims](https://help.tableau.com/current/server/en-gb/cli_authentication_tsm.htm#Options2).
    - Beginning in Tableau Server 2025.3, you can use the [tsm authentication openid <commands>](https://help.tableau.com/current/server/en-gb/cli_authentication_tsm.htm#TSMOIDC) to optionally enable single logout (SLO).
2. Type the following command to enable Open ID Connect:
    
    `tsm authentication openid enable`
3. Run `tsm pending-changes apply` to apply changes.
    
    If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case, there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behaviour. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/current/server/en-gb/cli_pending-changes.htm#pending-changes-apply).

## Configure OpenID to work with a forward proxy

By default, Tableau Server ignores proxy settings and sends all OpenID requests directly to the IdP.

Beginning with Tableau Server 2021.2.2 and newer, if Tableau is configured to use a forward proxy to connect to the internet, then you may configure Tableau Server to use the proxy host and port settings to contact the OpenID IdP.

How you configure Tableau Server is different depending on how you have implemented forward proxy in your organisation:

- Forward proxy is configured on the Windows computer where Tableau Server is running.
- Tableau Server sends all outbound traffic directly to a forward proxy server running in your organisation.

### Windows system proxy configuration

If your organisation has configured forward proxy on each Windows computer, use this method to use the system proxy configuration for OpenID on Tableau Server. Run the following commands:

tsm configuration set -k tomcat.useSystemProxies -v true

tsm pending-changes apply

### Forward proxy server

Use the command [tsm configuration set](https://help.tableau.com/current/server/en-gb/cli_configuration_tsm.htm#TSMSet) to make the changes.

- For HTTPS proxy hosts, use the following key-value pairs:
    
    `-k tomcat.https.proxyHost -v host.domain`
    
    `-k tomcat.https.proxyPort -v port_number`
    
    For example, if your proxy server is at `https://proxy.example.lan:8443`, then run the following commands:
    
    tsm configuration set -k tomcat.https.proxyHost -v proxy.example.lan
    
    tsm configuration set -k tomcat.https.proxyPort -v 8443
    
    tsm pending-changes apply
- For HTTP proxy hosts, use the following key-value pairs:
    
    `-k tomcat.http.proxyHost -v host.domain`
    
    `-k tomcat.http.proxyPort -v port_number`
    
    After you have set these keys, run `tsm pending-changes apply`.

## Customise and control data access using user attributes

User attributes are user metadata defined by your organisation. User attributes can be used to determine access in a typical attribute-based access control (ABAC) authorisation model. User attributes can be any aspect of the user profile, including job roles, departmental membership, management level, etc. They might also be associated with run-time user contexts like where the user is signed in or their language preference.

By including user attributes in your workflow, you can control and customise the user experience through data access and personalisation.

- **Data access**: User attributes can be used to enforce data security policies. This ensures that users only see the information they are authorised to see.
- **Personalisation**: By passing user attributes like location and role, your content can be customised to display only the information relevant to the user accessing it, making it easier for them to find the information they need.

**Summary of steps to pass user attributes**

The process of enabling user attributes in a workflow is summarised in the following steps:

1. Enable the user attributes setting
2. Include user attributes in the assertion
3. Ensure the content author includes user attribute functions and relevant filters
4. Review the content

### Step 1: Enable the user attributes setting

For security purposes, user attributes are only validated in an authentication workflow when the user attribute setting is enabled by a server admin.

1. Open TSM in a browser:
    
    https://<tsm-computer-name>:8850. For more information, see [Sign in to Tableau Services Manager Web UI](https://help.tableau.com/current/server/en-gb/sign_in_tsm.htm).
2. On the CONFIGURATION tab, select User Identity & Access > Authentication Method.
3. Under Authentication Method, select SAML in the drop-down menu.
4. Under **Step 8**, select the Enable capture of user attributes during SAML authentication tick box.
5. When done, do the following:
    
    1. Click Save Pending Changes.
    2. Click the Pending Changes button at the top of the page.
    3. Click Apply Changes and Restart.

### Step 2: Include user attribute in the assertion

Make sure the assertion contains the user attributes.

**Note:** Attributes in the SAML response are subject to a 4,096-character limit, with the exception of `scope` or `scp` attributes. If the attributes in the response, including user attributes, exceed this limit, Tableau removes the attributes and passes the `ExtraAttributesRemoved` attribute instead. The content author can then create a calculation with the `ExtraAttributesRemoved` attribute to determine how to display the content to users when the attribute has been detected.

**Example**

Suppose you have an employee, Fred Suzuki, who is a manager located in the South region. You want to ensure that, when Fred reviews reports, he is only able to see data for the South region. In a scenario like this, you might include the Region user attribute in the SAML response like in the example below.

<saml:Assertion xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion"
	<saml;Issuer">https://myidp.okta.com/saml</saml:Issuer">
   <saml;Subject">
	  <saml:NameId Format="urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress"fsuzuki@example.com</saml:NameID">
   <saml:AttributeStatement xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml:Attribute Name="Region" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml:AttributeValue">South</saml:AttributeValue">
    	</saml:Attribute">
   </saml:AttributeStatement">
</saml:Assertion">

### Step 3: Ensure the content author includes attribute functions

Ensure the content author includes the user attribute functions and related filters to control what data can be displayed in their content. To ensure the user attribute assertions are passed to Tableau, the content must contain one of the following user attribute functions:

- `USERATTRIBUTE('attribute_name')`
- `USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')`

The function that the content author uses depends on whether the user attributes are expected to return a single value or multiple values. For more information about these functions and examples of each, see [User Functions](https://help.tableau.com/current/pro/desktop/en-gb/functions_functions_user.htm#user_attributes) in the Tableau Help.

**Notes:**

- Preview of the content with these functions is not available when authoring in Tableau Desktop or in Tableau Cloud. The function will return NULL or FALSE. To ensure the user functions work as expected, we recommend the author review the functions after making the content available.
- To ensure content is rendered as expected, the content author might consider including a calculation that uses the `ExtraAttributesRemoved` that 1) checks for this attribute and 2) determines what to do with the content if it does, such as show a message. Tableau will only add the `ExtraAttributesRemoved` attribute and will remove all other attributes (except `scp` or `scope`) when the attributes in the SAML XML exceed 4,096 characters. This is to ensure optimal performance and to respect storage limitations.

**Example**

Continuing the example introduced in [Step 2: Include user attribute in the assertion](#step_pass_user_attribute) above: to pass the “Region” user attribute assertion to a workbook, the author can include `USERATTRIBUTEINCLUDES`. For example, `USERATTRIBUTEINCLUDES('Region', [Region])`, where ‘Region’ is the user attribute and \[Region\] is a column in the data. Using the new calculation, the author can create a table with Manager and Sales data. When the calculation is added, the workbook returns ‘False’ values as expected.

![](/tableau/current/en-gb/server/en-gb/Img/uaf_calc_view.png)

To show only the data associated with the South region in the embedded workbook, the author can create a filter and customise it to show values when the South region is ‘True’. When the filter is applied, the workbook becomes blank as expected because the function is returning ‘False’ values and the filter is customised to show ‘True’ values only.

![](/tableau/current/en-gb/server/en-gb/Img/uaf_filter_view.png)

### Step 4: Review the content

Review and validate the content.

**Example**

To conclude the example from [Step 3: Ensure the content author includes attribute functions](#step_include_uaf) above, you can see the Sales data in the view is customised to Fred Suzuki because his user context is the South region.

![](/tableau/current/en-gb/server/en-gb/Img/uaf_embedded_view_south.png)

Managers from the regions represented in the workbook should see the value associated with their region. For example, Sawdie Pawthorne from the West region sees data specific to her region.

![](/tableau/current/en-gb/server/en-gb/Img/uaf_embedded_view_west.png)

Managers whose regions are not represented in the workbook see a blank workbook.

### Known issues and limitations

There are a few known issues and limitations you should consider when working with user attribute functions.