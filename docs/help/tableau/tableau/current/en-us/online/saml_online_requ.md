---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc25597aabcada38b0aa33e540b4008f3d32a1d8a7c07ab5dca4c76e06bc5ffa
title: SAML Requirements for Tableau Cloud
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/saml_online_requ.md
canonical_url: https://help.tableau.com/current/online/en-us/saml_online_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e5f612622350b697c8ebfe751dc255299c3c1e841d1e870e8f29553d474acf4c
description: Review the SAML requirements for Tableau Cloud and TCM.
---
[Skip to main content](#main-content)

# SAML Requirements for Tableau Cloud

Before you configure SAML for Tableau Cloud or Tableau Cloud Manager (TCM), obtain what you need to meet the requirements.

- [Identity provider (IdP) requirements for Tableau configuration](#idp-reqs)
- [SAML compatibility notes and requirements](#compatibility-notes)
- [Using SAML SSO in Tableau client applications](#saml-sso-tableau-client)
- [Effects of changing authentication type on Tableau Bridge](#bridge-consequences)
- [XML data requirements](#xml-data-reqs)

**Note:** Separate setup and app integration is required to enable SAML authentication for Tableau Cloud and TCM.

## Identity provider (IdP) requirements for Tableau configuration

To configure Tableau Cloud or TCM for SAML, you need the following:

- **SSO with MFA is enabled.** As of February 2022, multi-factor authentication (MFA) through your SAML SSO identity provider (IdP) is a Tableau requirement.
    
    > [!WARNING]
    > 
    > **Important:** In addition to these requirements, we recommend that you dedicate a site administrator account that is always configured for [TableauID with MFA](https://help.tableau.com/current/online/en-us/to_security_mfa.htm). In the event of an issue with SAML or the IdP, a dedicated Tableau with MFA account ensures that you always have access to your site.
- Administrator access to your Tableau Cloud site or tenant. You must have administrator access to the Tableau Cloud site or tenant on which you want to enable SAML.
- List of users who will use SSO to access Tableau Cloud or TCM. You should gather the usernames (in email address format) for the users you want to allow single sign-on (SSO) access to Tableau.
- IdP account that supports SAML 2.0. You need an account with an external identity provider. Some examples include PingFederate, SiteMinder, and Open AM. The IdP must support SAML 2.0. You must have administrator access to that account.
- SHA256 is used as signing algorithm. As of May 2020, Tableau blocks IdP assertions and certificates that are signed with the SHA-1 algorithm.
- IdP provider that supports import and export of XML metadata. Although a manually created metadata file might work, Tableau Technical Support cannot assist with generating the file or troubleshooting it.
- IdP provider that enforces a maximum token age of 24 days or less (2073600 seconds). If the IdP allows a maximum age of tokens that is a greater length of time than the maximum age setting on Tableau (2073600 seconds), then Tableau will not recognize the token as valid. In this scenario, users will receive error messages (_The sign-in was unsuccessful. Try again._) when attempting to sign in to Tableau Cloud or TCM.

## SAML compatibility notes and requirements

- SP or IdP initiated: Tableau supports SAML authentication that begins at the identity provider (IdP) or service provider (SP).
- **Single Log Out (SLO):** Tableau supports both service provider (SP)-initiated SLO and identity provider (IdP)-initiated SLO.
    
    **Note:** To obtain the SLO URL for your site or tenant, download and refer to the metadata XML file your Tableau Cloud site or tenant generates. You can find this file by going to _one_ of the following places:
    
    - In Tableau Cloud, Settings > Authentication > New Configuration or Edit Configuration.
    - In TCM, Settings > Authentication.
- tabcmd and REST API: To use [tabcmd](https://help.tableau.com/current/online/en-us/tabcmd.htm) or the [Tableau REST API](https://help.tableau.com/current/api/rest_api/en-us/help.htm "Opens REST API help in a new tab"), users must sign in to Tableau Cloud using a personal access token (PAT). To use the [Tableau Cloud Manager REST API](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html "Opens TCM REST API help in a new tab"), users must sign in to TCM using a personal access token (PAT).
- Encrypted assertions: Tableau supports either cleartext or encrypted assertions.
- **Tableau Bridge reconfiguration required:** Tableau Bridge supports SAML authentication, but an authentication change requires reconfiguring the Bridge client. For information, see [Effects of changing authentication type on Tableau Bridge](#bridge-consequences).
- **Required signature algorithm:** For all new SAML certificates, Tableau Cloud or TCM requires the SHA256 (or greater) signature algorithm.
- **RSA key and ECDSA curve sizes:** The IdP certificate must have either an RSA key strength of 2048 or ECDSA curve size of 256.
- **NameID attribute:** Tableau requires the NameID attribute in the SAML response.
- **Custom domains:** If you configure a [Use a Custom Domain with Tableau Cloud](https://help.tableau.com/current/online/en-us/custom_domain.htm) for your Tableau Cloud site, you must update both the Tableau Cloud Entity ID and ACS URL in your IDP's application settings to reflect the custom domain. For example, if your custom domain is `analytics.example.com`, update these URLs to use that domain instead of the default Tableau Cloud URLs.

## Using SAML SSO in Tableau client applications

**Note:** Applies to Tableau Cloud only.

Tableau Cloud users with SAML credentials can also sign in to their site from Tableau Desktop or the Tableau Mobile app. For best compatibility, we recommend that the Tableau client application version matches that of Tableau Cloud.

Connecting to Tableau Cloud from Tableau Desktop or Tableau Mobile uses a service provider initiated connection.

### Redirecting authenticated users back to Tableau clients

When a user signs in to Tableau Cloud (using a SP-initiated workflow), Tableau Cloud sends a SAML request (`AuthnRequest`) to the IdP, which includes the Tableau application’s **RelayState** value. If the user has signed in to Tableau Cloud from a Tableau client such as Tableau Desktop or Tableau Mobile, it’s important that the **RelayState** value is returned with the IdP’s SAML response back to Tableau to direct users to a specific Tableau resource.

**Note:** **RelayState** is not supported for Site SAML on Tableau Server.

When the user initiates the sign in process to Tableau Cloud directly from the IdP (using an IdP-initiated workflow), the IdP can include a **RelayState** value in the SAML response to direct users to a specific Tableau resource. For example, the **RelayState** value could be set to `/#/site/[site-url]/views/[view-name]/[workbook-tab-name]`. **RelayState** must be passed in the form of "`dest=[path to the view]`" with % encoding.

When the **RelayState** value is not returned properly in these scenarios, the user is taken to their Tableau Cloud home page in the web browser, rather than being redirected back to the application they signed in from.

Work with your identity provider and internal IT team to confirm that this value will be included as part of the IdP’s SAML response.

### Effects of changing authentication type on Tableau Bridge

When you change the site’s authentication type or modify the IdP, publishers who use Tableau Bridge for scheduled extract refreshes will need to unlink and relink the client, and re-authenticate using the new method or IdP configuration.

For legacy schedules, unlinking the Bridge client removes all data sources, therefore you must set up the refresh schedules again. For online schedules, after relinking the client you must reconfigure the Bridge client pool.

The change in authentication type does not affect Bridge live queries or refreshes that run directly from the Tableau Cloud site (such as for underlying data in the cloud).

We recommend that you alert Bridge users to changes in their site authentication before you make it. Otherwise, they will become aware through authentication errors they get from the Bridge client, or when the client opens with a blank data source area.

## XML data requirements

You configure SAML using XML metadata documents that are generated by Tableau Cloud or TCM and by the IdP. During the authentication process, the IdP and Tableau exchange authentication information using these XML documents. If the XML does not meet the requirements, errors can occur when you configure SAML or when users try to sign in.

### HTTP POST and HTTP REDIRECT

Tableau Cloud or TCM supports HTTP POST and REDIRECT requests for SAML communications. In the SAML metadata XML document that is exported by the IdP, the `Binding` attribute can be set to:

- HTTP-POST
- HTTP-REDIRECT
- HTTP-POST-SimpleSign

### Dynamic group membership using SAML assertions

**Note:** Applies to Tableau Cloud only.

Beginning in June 2024 (Tableau 2024.2), if SAML is configured and the capability’s setting enabled, you can dynamically control group membership through custom claims included in the SAML XML response sent by the identity provider (IdP).

When configured, during user authentication, the IdP sends the SAML assertion that contains two custom group membership claims: group (`https://tableau.com/groups`) and group names (for example, "Group1" and "Group2") to assert the user into. Tableau validates the assertion and then enables access to the groups and the content whose permissions are dependent on those groups.

For more information, see [Dynamic group membership using assertions](https://help.tableau.com/current/online/en-us/to_add_users_groups.htm#assertions).

**Example SAML XML response**

<saml2p:Response
  xmlns:saml2p="urn:oasis:names:tc:SAML:2.0:protocol"
    .....
    .....
  <saml2:Assertion
    .....
    .....
    xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion"
    <saml2:AttributeStatement
  		xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml2:Attribute
    		Name="https://tableau.com/groups"
			NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">Group1
			</saml2:AttributeValue>
			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">Group2
			</saml2:AttributeValue>
    	<saml2:Attribute>
    </saml2:AttributeStatement>
  </saml2:Assertion>
</saml2p:Response>

### User attributes in SAML assertions

**Note:** Applies to Tableau Cloud only.

Beginning in October 2025 (Tableau 2025.3), when configured and the capability's setting is enabled, you can pass users attribute assertions from the SAML XML response sent by the identity provider (IdP) to Tableau Cloud during sign-in. These user attributes can be used with Tableau's user attribute functions (`USERATTRIBUTE()`, `USERATTRIBUTEINCLUDES()`) to dynamically control and customize content. Tableau validates the assertion and then enables access to the content.

For more information, see [Customize and control data access using user attributes](https://help.tableau.com/current/online/en-us/saml_config_site.htm#user_attributes).

**Example SAML XML response**

<saml2p:Response
  xmlns:saml2p="urn:oasis:names:tc:SAML:2.0:protocol"
    .....
    .....
  <saml2:Assertion
    .....
    .....
    xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion"
    <saml2:AttributeStatement
  		xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml2:Attribute
    		Name="Region"
			NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">South
			</saml2:AttributeValue>
			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">South West
			</saml2:AttributeValue>
    	<saml2:Attribute>
    </saml2:AttributeStatement>
  </saml2:Assertion>
</saml2p:Response>