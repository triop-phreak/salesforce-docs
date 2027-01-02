---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b79c8a1a251a90f403bcebbeed5e78e121a3115f8a568d54b9820e3c4694bff
title: Configure Connected Apps with Direct Trust
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/connected_apps_direct.md
canonical_url: https://help.tableau.com/current/online/en-us/connected_apps_direct.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 20ec5a4daf2f5b0cc0733180730b61e1dabc3d06dd50b780d8f1eeaba6f2bd1f
description: Configure a connected app with direct trust using a secret and JWT for embedded content.
---
[Skip to main content](#main-content)

# Configure Connected Apps with Direct Trust

Beginning in early January 2022, Tableau connected apps enable a seamless and secure authentication experience by facilitating an explicit trust relationship between your Tableau Cloud site and external applications.

**Notes:** In order for the session token to be valid, the clocks of the external application and the server that hosts the external application must be set to Coordinated Universal Time (UTC). If either clock uses a different standard, the connected app will not be trusted.

## How Tableau connected apps work with direct trust

The trust relationship between your Tableau Cloud site and external application is established and verified through an authentication token in the JSON Web Token (JWT) standard, which uses a shared secret provided by the Tableau connected app and signed by your external application.

### Key components of a connected app

The following components of the connected work together with the JWT in your external application to authenticate users and display embedded content.

- **Secrets:** Secrets are keys shared by Tableau and your external application. They are used in signatures that form the JWT. A secret is required when using connected apps for embedding authentication or REST API authorization. Secrets can be created in a connected app, do not expire, and remain valid until deleted.
- **Domain allowlist (embedding workflows only):** You can specify a list of allowed domains in each connected app. Tableau content embedded through a connected app is only allowed under the specified domains. This helps ensure that content is exposed under the domains that are secured and approved by your business.
- **Access level (embedding workflows only):** You can specify what content can be embedded through a connected app by associating a connected app with one project or all projects. If you specify one project, only the content in the selected project can be embedded through the connected app. If you want to specify multiple projects, you must use the Tableau REST API.

### Connected app workflow

#### Embedding workflows

The diagram below illustrates how authentication works between your external application (web server and webpage) and Tableau connected app.

![A diagram that illustrates the flow of data between a webpage, an external application, and Tableau.](/tableau/current/en-us/online/en-us/Img/connectedapp_how.png)

1. **User visits the webpage:** When a user visits the embedded content on a webpage, webpage sends a GET request to your external application to retrieve the HTML on that webpage.
2. **External application constructs an authentication token:** The external application constructs a JWT, which contains a secret from the connected app (see Step 3 below for additional JWT requirements) and the scope of user access for the embedded content. The secret is signed by the external application and is used for verification of the trust relationship in a later step.
3. **External application responds with authentication token:** The external application responds to the page with the JWT in the embedded content’s URL called by the webpage.
4. **Webpage requests content from Tableau**: With the attempt to load the embedded content, the webpage calls the embedded content’s URL, which sends a GET request to Tableau.
5. **Tableau validates the token:** Tableau receives the JWT and verifies the trust relationship with the external application by identifying the connected app and shared secret used in the JWT. Then Tableau creates a session for the user. The session not only respects the embedding scopes defined in the JWT, but also the restrictions specified in the connected app, including the allowed domains and allowed projects.
6. **Tableau returns the content based on the restricted embedding context:** The embedded content only loads when the page is under an allowed domain and the content is published to an allowed project (if applicable). The authenticated user can only interact with the embedded content by the scope defined in the JWT.

## Create a connected app

### Step 1: Create a connected app

Create a connected app from Tableau Cloud’s Settings page.

**Note:** Starting from November 2026, a site can have up to 1,000 connected apps created.

1. As a site admin, sign in to Tableau Cloud.
2. From the left pane, select Settings > Connected Apps.
3. Select the New Connected App button drop-down arrow and select Direct Trust.
4. In the Create Connected App dialog box, do _one_ of following:
    - For _REST API authorization workflows (including Metadata API workflows that use the REST API for authentication)_, in the Connected app name text box, enter a name for the connected app and select the Create button.
        
        **Note:** You can ignore Access level and Domain allowlist when configuring a connected app for REST API and Metadata API authorization.
    - For _embedding workflows_, do the following:
        1. In the Connected app name text box, enter a name for the connected app.
        2. From the Applies to drop-down menu, select All project or Only one project to control which views or metrics can be embedded. If you select the "Only one project" option, select the specific project to scope to. For more information about these two options, see [Access level (embedding workflows only)](#projects).
            
            **Notes:** 
            
            - In October 2023 (Tableau 2023.3), Tableau retired the ability to embed metrics.
            - In February 2024 (Tableau 2024.1), you can specify multiple projects using the Tableau REST API. For more information, see [Create Connected App](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_connected_app.htm#create_connectedapp) and [Update Connected App](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_connected_app.htm#update_connectedapp) methods in the REST API Help.
        3. In the Domain allowlist, specify the domains using the rules described in [Domain formatting](#domain_formatting) below to control where views or metrics can be embedded.
            
            **Important:** We recommend using the domain allowlist as a security best practice to ensure Tableau content is only embedded in locations that you allow.
        4. When finished, select the Create button.
            
            ![A form for creating a connected app, including fields for app name, access level, and domain allowlist.](/tableau/current/en-us/online/en-us/Img/connectedapp_create.png)
5. Next to the connected app's name, select the actions menu and select Enable. For security purposes, a connected app is set to disabled by default when created.
    
    ![Enable, edit, or delete connected apps dialog.](/tableau/current/en-us/online/en-us/Img/connectedapp_action_menu.png)
6. Make note of the connected app’s ID, also known as the client ID, to use in Step 3 below.
    
    ![Your client ID and a "Copy" button.](/tableau/current/en-us/online/en-us/Img/connectedapp_clientid.png)

### Step 2: Generate a secret

You can generate a total of two secrets for each connected app. The second secret can be used for secret rotation purposes to help protect against issues if a secret is compromised.

1. On the detail page of the connected app you created in Step 1, select the Generate New Secret button.
2. Make note of the secret ID and secret value to use in Step 3 below.
    
    ![Generated date, ID, and value of an action.](/tableau/current/en-us/online/en-us/Img/connectedapp_secret.png)

### Step 3: Configure the JWT

After you’ve generated a secret, you want to enable your external application to send a valid JWT. JWT is a standard used to securely transfer information between two parties. The JWT is signed by your external application to securely send information to Tableau Cloud. The JWT references the connected app, the user that the session is being generated for, and the level of access the user should have.

A valid JWT includes the following information:

- Connected app ID, also known as the client ID, from Step 1
- Secret ID and secret value generated in Step 2
- Registered claims and header: <table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Claim</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Name</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Description or required value</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>kid</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Secret ID</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Required (in header). The  connected app's secret key identifier.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>iss</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Issuer</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Required (in header). Unique issuer URI that identifies the trusted connect app and its signing key.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>alg</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Algorithm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Required (in header). JWT signing algorithm. Only HS256 is supported.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>sub</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Subject</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">User name (email address) of the authenticated <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> user.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>aud</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Audience</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Value must be: "<code>tableau</code>".</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>exp</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Expiration Time</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">A valid JWT must not be expired. The expiration time (in UTC) of the JWT must be within the maximum validity period, which is 10 minutes.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>jti</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT ID</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Required as a claim. The JWT&nbsp;ID&nbsp;claim provides a unique identifier for the JWT and is case sensitive.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>scp</code>"
                                <p><b style="font-style: normal;">Important:</b> Do not use "<code>scope</code>".</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Scope</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">For <i>embedding workflows</i>, supported values include:
                                <p>"<code>tableau:views:embed</code>"<br>"<code>tableau:views:embed_authoring</code>"<br>"<code>tableau:metrics:embed</code>" (Retired in October 2023 (Tableau 2023.3))<br>"<code>tableau:ask_data:embed</code>"
(Retired in February 2024 (Tableau 2024.1))</p><p><b>Notes:</b></p><ul><li>Values must be passed as a list type.
</li><li>For <code>tableau:views:embed</code> and <code>tableau:views:embed_authoring</code>, the scope respects users’ permissions already configured in <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> and allows users to interact with the tools in the embedded view if available in the original view.
</li><li>We recommend the embed code exclude the toolbar parameter. For more information see  <a href="#known_issues" class="xref">Known issues (embedding workflows only)</a> below.
</li></ul><p>For <i>REST&nbsp;API authorization workflows</i>, see <a href="https://help.tableau.com/current/online/en-us/connected_apps_scopes.htm#scopes" class="xref">REST API methods that support JWT&nbsp;authorization</a>.</p><p>For <i>Metadata API workflows that use the REST API for authentication</i>, the only supported scope is <code>tableau:content:read</code>.</p><p>For <i>VizQL Data Service workflows that use the REST API for authentication</i>, the only supported scope is <code>tableau:viz_data_service:read</code>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>https://tableau.com/oda</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">On-demand access - claim (enable capability)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">For <i>embedding workflows</i> only.
                                <p>Value must be "<code>true</code>" and one or more Tableau Cloud groups must be specified (see next row). For more information, including prerequisites like the Embedding Analytics or Capacity-based Viewer Blocks license, see the <a href="https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">Customize and Control Data Access</a> page in the Tableau Embedding API v3 Help.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2"><code>https://tableau.com/groups</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">On-demand access - claim (specify group name)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">For <i>embedding workflows</i> only.
                                <p>Value must match the name of one or more groups in Tableau Cloud. For more information, including prerequisites like the Embedding Analytics or Capacity-based Viewer Blocks license, see the <a href="https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">Customize and Control Data Access</a> page in the Tableau Embedding API v3 Help.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dynamic group membership</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">For <i>embedding workflows</i> only.
                                <p>Value must match the name of one or more groups in Tableau Cloud. For more information, see <a href="https://help.tableau.com/current/online/en-us/to_add_users_groups.htm#assertions" class="xref">Dynamic group membership using assertions</a>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(User attribute)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(User attribute values)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">For <i>embedding workflows</i> only.
                                <p>You can include user attributes in the JWT. Then when user attribute functions are used in embedded content, Tableau checks the  authenticated user’s context and determines what data can display at runtime. </p><p><b>Notes:</b></p><ul><li><p>Check the <a href="https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_user_attributes.html#known-issues" target="_blank">Tableau Embedding API v3</a> Help for <i>known issues</i> and <i>limitations</i> that might affect your workflow.</p></li><li><p>For the user attribute to work, 1) you must enable the <span class="uicontrol">Control User Access in Authentication Workflows</span> setting and 2) the content author must create a <a href="https://help.tableau.com/current/pro/desktop/en-us/functions_functions_user.htm#user_attributes" target="_blank">user attribute function</a>. </p></li><li>User attributes are case sensitive.
</li></ul></td></tr></tbody></table>

#### Example JWTs

Here are example JWTs in both Java and Python languages. The Java and Python examples use the nimbus-jose-jwt library and the PyJWT library, respectively.

**Java**

import com.nimbusds.jose.\*;
import com.nimbusds.jose.crypto.\*;
import com.nimbusds.jwt.\*;

import java.util.\*;

...

String secret = "secretvalue";
	String kid = "connectedAppSecretId";
	String clientId = "connectedAppClientId";
	List<String> scopes = new
ArrayList<>(Arrays.asList("tableau:views:embed"));
	String username = "user@domain.com";
	JWSSigner signer = new MACSigner(secret);
	JWSHeader header = new
JWSHeader.Builder(JWSAlgorithm.HS256).keyID(kid).customParam("iss", clientId).build();
	JWTClaimsSet claimsSet = new JWTClaimsSet.Builder()
		.issuer(clientId)
		.expirationTime(new Date(new Date().getTime() + 60 \* 1000)) //expires in 1 minute
		.jwtID(UUID.randomUUID().toString())
		.audience("tableau")
		.subject("username")
		.claim("scp", scopes)
		.claim("https://tableau.com/oda", "true")
		.claim("https://tableau.com/groups", "Contractors", "Team C", "Group1", "Group2")
		.claim("Region", "East")
		.build();
	SignedJWT signedJWT = new SignedJWT(header, claimsSet);
	signedJWT.sign(signer);
	model.addAttribute("token", signedJWT.serialize());

**Python**

import jwt

token = jwt.encode(
	{
		"iss": connectedAppClientId,
		"exp": datetime.datetime.utcnow() + datetime.timedelta(minutes=5),
		"jti": str(uuid.uuid4()),
		"aud": "tableau",
		"sub": user,
		"scp": \["tableau:views:embed", "tableau:metrics:embed"\],
		        "https://tableau.com/oda":"true",
		        "https://tableau.com/groups": \["Contractors", "Team C", "Group1", "Group2"\],
		        "Region": "East"
	},
		connectedAppSecretKey,
		algorithm = "HS256",
		headers = {
		'kid': connectedAppSecretId,
		'iss': connectedAppClientId
        }
  )

After you’ve configured the JWT, when the code is run by your external application, it will generate a token.

### Step 4: Next steps

#### For embedding workflows

After the JWT has been configured, you must add embed code to your external application. Ensure that you include the valid JWT you configured in Step 3 above in the web component that your external application calls.

For more information about embedding Tableau content and capabilities supported in embedding workflows, see the following:

- Embed Tableau content using the [Tableau Embedding API v3](https://help.tableau.com/current/api/embedding_api/en-us/index.html).
- User attributes for attribute-based access control (ABAC), on-demand access, and dynamic group membership, see [Customize and Control Data Access](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_user_attributes.html) in the Tableau Embedding API v3.
- Embed metrics, see [Embed Metrics into Webpages](https://help.tableau.com/current/pro/desktop/en-us/embed_metrics.htm) topic in the Tableau Help. (In October 2023 (Tableau 2023.3), Tableau retired the ability to embed metrics.)

**Note:** For users to successfully authenticate when they access embedded content, browsers must be configured to allow third-party cookies.

#### For REST API authorization workflows

After the JWT has been configured, you must add the valid JWT to the REST API Sign In request for authorized access. For more information, see [Access Scopes for Connected Apps](https://help.tableau.com/current/online/en-us/connected_apps_scopes.htm).

#### For Metadata API workflows

After the JWT has been configured, you must add the valid JWT to the REST API Sign In request. For more information, see [Access Scopes for Connected Apps](https://help.tableau.com/current/online/en-us/connected_apps_scopes.htm).

#### For external tokens for SCIM workflows

After the JWT has been configured, you must have SAML authentication configured and the SCIM capability enabled. For more information, see [Configure Connected Apps with Direct Trust](#scim).

## Manage a connected app

The Connected Apps page is where you can manage all the connected apps for your site. You can perform tasks such creating, deleting, and disabling connected apps; and revoking or generating new secrets if existing secrets have been compromised.

1. As a site admin, sign in to Tableau Cloud.
2. From the left pane, select Settings > Connected Apps.
3. Select the check box next to the connected app you want to manage and do one or more of the following:
    
    - **Generate a new secret** according to the rotation timeline specified by your organization’s security policies. To generate an additional secret, click on the name of the connected app and then click the Generate New Secret button. A connected app can have a maximum of two secrets. Both secrets can be active at the same time, do not expire, and remain valid until deleted.
    - **Review the connected app details** by selecting the name of the connected app to see when the connected app was created, its ID, project and domain scopes, and its secrets.
    - **Change the project scope or domain**, in the Actions menu, select Edit. Make your changes and select Update.
        
        **Note:** If you change the project or domain scopes and the embedded content doesn’t exist in either the new project or new domain, the embedded view or metric is unable to display and users will see an error when accessing the embedded content.
    - **Delete a secret** by selecting the connected app's name. On the connected app’s page, click Actions next to the secret and select Delete. In the confirmation dialog box, select Delete again.
        
        **Note:** If the connected app’s secret is being used by an external application, the embedded view or metric is unable to display after the secret is deleted. For more information, see [Effects of disabling or deleting a connected app, or deleting a secret](#effects) below.
    - **Disable a connected app**, in the Actions menu, select Disable. If the connected app is being used by an external application, the embedded view or metric is unable to display after the connected app is disabled. For more information, see [Effects of disabling or deleting a connected app, or deleting a secret](#effects) below.
    
    ![A form displaying two randomly generated client codes.](/tableau/current/en-us/online/en-us/Img/connectedapp_details.png)

### Effects of disabling or deleting a connected app, or deleting a secret

To display embedded content to your user or enable REST API access through a connected app, the connected app must be enabled and its secret generated. If the connect app is being used in your external application and is either disabled or deleted, or its secret deleted or replaced, users will get a 403 error.

To avoid this issue, ensure the connect app is enabled and the JWT is using the correct secret ID and value.

### Access level (embedding workflows only)

You can select one of two project types when configuring a connected app's access level. The access level controls which content can be embedded.

- **All projects:** This option enables the content in all projects to be embedded
- **Only one project:** This option enables only the content in the specified project to be embedded. If the specified project contains nested projects, embedding content in those nested projects is not enabled.

**About multiple projects**

Starting in February 2024 (Tableau 2024.1), you can enable the content in multiple projects for a connected app using the Tableau REST API only. To specify which projects, use the "project IDs" in either the [Create a Connected App](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_connected_app.htm#create_connectedapp) or [Update a Connected App](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_connected_app.htm#update_connectedapp) methods.

**Note:** When multiple projects are configured for your connected app, Tableau displays **Multiple projects** for the connected app's access level. If you select either Only one project or All projects and update the connected app, the "Multiple projects" option will no longer be visible. If you need to configure the connected app for multiple projects again, you must use the REST API.

### Domain allowlist rules (embedding workflows only)

The connected app’s domain allowlist enables you to restrict access to embedded Tableau content to all domains or some domains; or exclude some domains or block all domains.

**Important:** We recommend using the domain allowlist as a security best practice to ensure Tableau content is only embedded in locations that you allow.

#### Domain options

You can select one of two options when configuring a connected app’s domain allowlist:

- **All domains:** As the default option, this option enables unrestricted access to embedded content.
- **Only specific domains:** This option gives you the ability to scope down access to embedded content. If you use this option, follow the formatting rules specified in the following section, [Domain formatting](#domain_formatting).

#### Domain formatting

In the domain allowlist text box, you can enter one or more domains using the formatting examples below.

**Note:** Domain formatting rules also apply when using the [Connect App methods](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_connected_app.htm) in the Tableau REST API.

Here are some formatting examples based on common scenarios:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">To specify...</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Example</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Embedding access</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Range of domains</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">*.myco.com</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Embedded content is accessible from all subdomains under myco.com.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">All ports</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:*</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Embedded content is access from all ports in myco.com.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Specific port</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:8080</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Embedded content is accessible from port 8080 in myco.com only.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Multiple discrete domains</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com<br>events.myco.com<br>ops.myco.com<br></td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Embedded content is accessible from all three domains.</p>
                                <p><b>Note:</b> When specifying multiple domains, type each domain on a new line or separate domains with a space. For the REST&nbsp;API, domains must be separated by a space.</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Secure traffic only</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Embedded content is securely accessible regardless of domain.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Secure traffic to all ports for a range of domains</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://*myco.com:*</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Embedded content is securely accessible from all ports on all subdomains under myco.com.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">No domains</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[no domains]</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Access to embedded content is blocked.</td>
                        </tr>
                    </tbody>
                </table>

### Known issues (embedding workflows only)

There are a couple of known issues when using connected apps that will be addressed in a future release.

- **Toolbar features:** When embedded content has the toolbar parameter defined, not all toolbar features will work. To work around this issue, we recommend you hide the toolbar parameter like in the example below.
    
    <tableau-viz id='tab-viz' src='https://online.tableau.com/t/<your\_site>/...'
    	toolbar='hidden'>
    </tableau-viz>

- **Published data sources:** Published data sources set to Prompt User for database credentials will not display. To work around this issue, if possible, we recommend data source owners embed their database credentials instead.

- **Ask Data objects in embedded dashboards:** Ask Data objects in embedded dashboards will not load. (In February 2024 (Tableau 2024.1), Tableau retired Ask Data.)
- **Metrics and domain allowlists:** Embedded metrics views will display despite access restrictions that might be specified in the connected apps' domain allowlists. **Note:** Metrics data accessed from toolbars of embedded views will work as expected. (In October 2023 (Tableau 2023.3), Tableau retired the ability to embed metrics.)

## Troubleshoot

You can refer to [Troubleshoot Connected Apps - Direct Trust](https://help.tableau.com/current/online/en-us/connected_apps_troubleshoot.htm) for errors that might be associated with the connected app and suggested troubleshooting steps.