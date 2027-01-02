---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68d59c43419dfdf90f81ae250e8046839f6eda5e65e6f165fc825aebe727289b
title: Configure SAML with Microsoft Entra ID
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/saml_config_azure_ad.md
canonical_url: https://help.tableau.com/current/online/en-gb/saml_config_azure_ad.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9f4f14dabd8e8da83157e87ebf442b7b3eb2a7394e761640be46d39b80bfc1f
description: Configure Microsoft Entra ID as a SAML identity provider for Tableau Cloud or TCM.
---
[Skip to main content](#main-content)

# Configure SAML with Microsoft Entra ID

If you’ve configured Microsoft Entra ID (also known as Microsoft Azure Active Directory (Azure AD)) as your SAML identity provider (IdP), use the information in this topic alongside the Microsoft Entra documentation to add Tableau Cloud or Tableau Cloud Manager (TCM) to your single sign-on applications.

**Notes:** 

- These steps reflect a third-party application and are subject to change without our knowledge. If the steps described here do not match the screens you see in your IdP account, you can use the general [SAML configuration steps](https://help.tableau.com/current/online/en-gb/saml_config_site.htm#SAML), along with the IdP’s documentation.
- Beginning in February 2022, multi-factor authentication (MFA) through your SAML SSO identity provider (IdP) is a Tableau requirement.
- The configuration steps in the IdP may be in a different order from the one you see in Tableau.

## Prerequisites

Before you can configure Tableau and SAML with Entra ID, your environment must have the following:

- [Meet the Prerequisites](https://learn.microsoft.com/en-gb/entra/identity/saas-apps/tableauonline-tutorial#prerequisites) as described in the Tutorial: Microsoft Entra SSO integration with Tableau Cloud documentation

- [Create a Microsoft Entra test user](https://learn.microsoft.com/en-gb/entra/identity/saas-apps/tableauonline-tutorial#create-a-microsoft-entra-test-user) as described in the Tutorial: Microsoft Entra SSO integration with Tableau Cloud documentation

## Step 1: Get started

In Tableau Cloud, do the following:

1. Sign in to your Tableau Cloud site as a site administrator, and select Settings > Authentication.
2. On the Authentication tab, click the New Configuration button, select SAML from the Authentication drop-down and then enter a name for the configuration.
    
    ![Screen shot of Tableau Cloud site authentication settings – new configuration page](/tableau/current/en-gb/online/en-gb/Img/saml_config_site3.png)
    
    **Note:** Configurations created before January 2025 (Tableau 2024.3) can't be renamed.

Alternatively, in TCM, do the following:

1. Sign in to TCM as a cloud administrator, and select Settings > Authentication.
2. Select the Enable an additional authentication method tick box, and select SAML from the Authentication drop-down.
3. Click the Configuration (required) drop-down arrow.

In Entra, do the following:

**Note:** For TCM, you use the "Tableau Cloud application" in the IdP to configure TCM authentication.

1. Sign in to the [Microsoft Entra admin centre](https://entra.microsoft.com/) as at least a Cloud Application Administrator.
2. Navigate to Enterprise applications > New application.
3. On the Browse Microsoft Entra Gallery page, enter ‘Tableau Cloud’ in the search box.
4. Select Tableau Cloud from the search results, and in the right panel, optionally change the default name of the application instance and then click Create.  
    **Notes:** 
    
    - Adding the instance of Tableau Cloud application might take a few moments.
    - When creating an instance of the Tableau Cloud application through the gallery, SAML is the only configuration type supported for integration with Tableau.
5. In the left pane, navigate to Single sign-on.
6. On the “Select a single sign-on method” page, select SAML.
7. On the “Set up Single Sign-On with SAML” page, next to Basic SAML Configuration, click Edit and do the following:
    
    1. In the Identifier (Entity ID) text box, enter the following placeholder URL that you will edit again in step 3: `https://sso.online.tableau.com/public/sp/metadata?alias=<entityid>`
    2. In the Reply URL text box, enter the following placeholder URL that you will edit again in step 3: `https://sso.online.tableau.com/public/sp/`
    3. Select Save.
8. Then, next to SAML Signing Certificate, click Edit.
9. Click Download to download the Federation Metadata XML.
10. Finally, next to Attributes & Claims, select Edit to prepare for step 2.2 below.

## Step 2: Configure SAML in Tableau Cloud or TCM

Complete the following procedure after you save the SAML metadata file from Entra, as described in the section above.

**For Tableau Cloud**

1. Back in Tableau Cloud, on the New Configuration page, under 2\. Upload metadata to Tableau, click the Choose a file button and navigate to the SAML metadata file you saved from Entra. This automatically fills the IdP entity ID and SSO Service URL values.
2. Under 3\. Map attributes copy the corresponding attribute names (assertions) from the Entra’s Attributes & Claims section:
    
    1. For the Username field, enter the correct assertion value used by your organisation. For example, your organisation might use `nameID`, `mail`, `userprincipalName`, the `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name` URL or another assertion value.
    2. For the remaining optional fields, copy the URL claim names.
3. Under 4\. Choose default for embedding views (optional), select the experience you want to enable when users access embedded Tableau content.
4. Select the Save and Continue button.
5. Go to 5\. Get Tableau Cloud metadata to prepare for step 3.1 below.

**For TCM**

1. Back in TCM, on the Authentication page, under 2\. Upload metadata to Tableau, click the Choose a file button and navigate to the SAML metadata file you saved from Entra. This automatically fills the IdP entity ID and SSO Service URL values.
2. Under 3\. Map attributes copy the corresponding attribute names (assertions) from the Entra’s Attributes & Claims section:
    
    1. For the Username field, enter the correct assertion value used by your organisation. For example, your organisation might use `nameID`, `mail`, `userprincipalName`, the `http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name` URL or another assertion value.
    2. For the remaining optional fields, copy the URL claim names.
3. Select the Save and Continue button.
4. Go to 4\. Get Tableau Cloud metadata to prepare for step 3.1 below.

## Step 3: Configure "Tableau Cloud application" in your IdP

1. Back in the Entra, on the “Set up Single Sign-On with SAML” page, next to Basic SAML Configuration, click Edit and do the following:
    
    1. For Identifier (Entity ID), do one of the following:
        
        - Under Tableau Cloud's 5\. Get Tableau Cloud metadata, copy the Tableau Cloud entity ID URL.
        - Under TCM's 4\. Get Tableau Cloud metadata, copy the Tableau Cloud entity ID URL.
    2. For Reply URL, do one of the following:
        
        - Under Tableau Cloud's 5\. Get Tableau Cloud metadata, copy the Tableau Cloud ACS URL.
        - Under TCM's 4\. Get Tableau Cloud metadata, copy the Tableau Cloud ACS URL.
    3. Select Save.

## Step 4: Test the SAML configuration

In Entra, do the following:

- Assign the [Microsoft Entra test user](https://learn.microsoft.com/en-gb/entra/identity/saas-apps/tableauonline-tutorial#assign-the-microsoft-entra-test-user) as described in the Tutorial: Microsoft Entra SSO integration with Tableau Cloud documentation.

In Tableau Cloud or TCM, do the following:

1. Add that Entra user to Tableau Cloud or TCM to test the SAML configuration.
    
    - To add users in Tableau Cloud, see the [Add Users to a Site](https://help.tableau.com/current/online/en-gb/sites_addusers.htm) topic.
    - To add users in TCM, see the [Manage Users With Tableau Cloud Manager](https://help.tableau.com/current/online/en-gb/cloud_manager_users.htm) topic.
2. Do _one_ of the following:
    
    - In Tableau Cloud, on the New Configuration page, under 7\. Test configuration, click the Test Configuration button.
    - In TCM, on the Authentication page, under 6\. Test configuration, click the Test Configuration button.

We highly recommend that you test the SAML configuration to avoid any locked-out scenarios. Testing the configuration helps ensure that you have configured SAML correctly before changing the authentication type of your users to SAML. To test the configuration successfully, make sure that there is at least one user who you can sign in as who is already provisioned in the IdP and added to your Tableau Cloud or TCM with SAML authentication type configured.

## Additional notes for SAML support with Microsoft Entra ID

- To avoid enabling SP-initiated single logout (SLO), ensure that the IdP metadata uploaded to Tableau Cloud or TCM SAML settings does not contain the SLO endpoint. Alternatively, in the IdP metadata that you upload to Tableau Cloud or TCM SAML settings, you can replace the existing “SingleLogoutService” value with "https://sso.online.tableau.com/public/idp/SSO”.
- If using IdP-initiated SSO for your application, do not provide a “Sign-On URL” value in the Tableau Cloud or TCM application from the gallery in Entra. Providing a value for this field will bypass IdP-initiated SSO.
- If you configure a [Use a Custom Domain with Tableau Cloud](https://help.tableau.com/current/online/en-gb/custom_domain.htm) for your Tableau Cloud site, you must update both the Tableau Cloud Entity ID and ACS URL in your IDP’s application settings to reflect the custom domain. For example, if your custom domain is `analytics.example.com`, update these URLs to use that domain instead of the default Tableau Cloud URLs.
    
    For example, update Entra ID’s **Identifier**(Entity ID) and **Reply URL**(ACS URL).