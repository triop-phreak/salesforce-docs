---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b38a5b0602dd574c937755ffaee5e53cf9c30389f15a91fd5ba9c69814c3fea2
title: Configure SAML with OneLogin
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/saml_config_onelogin.md
canonical_url: https://help.tableau.com/current/online/en-us/saml_config_onelogin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c0e52268afcb094bd48b4f09a6d71c777e8ed5436646ef819379751257103c4
description: Configure OneLogin as a SAML identity provider for Tableau Cloud or TCM.
---
[Skip to main content](#main-content)

# Configure SAML with OneLogin

If you use OneLogin as your SAML identity provider (IdP), you can use the information in this topic to set up SAML authentication for Tableau Cloud or Tableau Cloud Manager (TCM).

These steps assume that you have permissions for modifying your organization’s OneLogin portal, and you are comfortable reading XML and pasting values into attributes.

**Notes:** 

- These steps reflect a third-party application and are subject to change without our knowledge. If the steps described here do not match the screens you see in your IdP account, you can use the general [SAML configuration steps](https://help.tableau.com/current/online/en-us/saml_config_site.htm#SAML), along with the IdP’s documentation.
- Beginning February 2022, multi-factor authentication (MFA) through your SAML SSO identity provider (IdP) is a Tableau requirement.
- The configuration steps in the IdP may be in a different order than what you see in Tableau.

## Step 1: Get started

In Tableau Cloud, do the following:

1. Sign in to your Tableau Cloud site as a site administrator, and select Settings > Authentication.
2. On the Authentication tab, click the New Configuration button, select SAML from the Authentication drop-down, and then enter a name for the configuration.
    
    ![Screen shot of Tableau Cloud site authentication settings -- new configuration page](/tableau/current/en-us/online/en-us/Img/saml_config_site3.png)
    
    **Note:** Configurations created before January 2025 (Tableau 2024.3) can't be renamed.

Alternatively, in TCM, do the following:

1. Sign in to TCM as a cloud administrator, and select Settings > Authentication.
2. Select the Enable an additional authentication method check box, and select SAML from the Authentication drop-down.
3. Click the Configuration (required) drop-down arrow.

In OneLogin, do the following:

1. Open a new browser tab or window, sign in to your OneLogin admin portal, and then do the following:
2. On the Applications page, select Add Apps. Search for Tableau, and in the results, select Tableau Cloud SSO. In this area you configure the SAML connection.
    
    **Note:** The Tableau Cloud SSO option for OneLogin does not work with Tableau Server.
3. On the **Info** page, set up your portal preferences. If you have more than one Tableau Cloud site, include the site name in the Display Name field to help users know which site to select.
4. On the SSO page, select and copy the URI shown in the SLO Endpoint (HTTP) field.
    
    **Note:** Although the label indicates HTTP, the URI provided is an **https** address, because the SLO (single logout) endpoint uses SSL/TLS encryption.
5. On the same page, select More Actions > SAML Metadata, and save the OneLogin metadata file to your computer.

## Step 2: Configure SAML in Tableau Cloud or TCM

Complete the following steps after you download the SAML metadata file from OneLogin, as described in the section above.

**For Tableau Cloud**

1. Back in Tableau Cloud, on the New Configuration page, under 2\. Upload metadata to Tableau, click the Choose a file button and navigate to the SAML metadata file you downloaded from OneLogin.
    
    **Important:** If you encounter any issues with uploading the OneLogin metadata file, consider using a non-default certificate with OneLogin. To create a new certificate, from the Onelogin admin portal, select Security > Certificates. If you create a new certificate, ensure the Tableau Cloud application in OneLogin uses this new certificate.
2. Continue to 3\. Map attributes and set the values as follows:
    
    1. For Username, enter Email. This is the email address the users use to sign in to Tableau Cloud.
    2. For Email address, enter the optional attribute value according to the IdP's documentation. This attribute is the email address where the user should receive notifications if different from username. The email address attribute is used for notifications purposes only and not used for sign-in.
    3. For Display name, select the First and last name radio button.
        
        1. For First name, enter FirstName.
        2. For Last name, enter LastName.
    
    ![Screenshot of the SAML configuration page -- step 3. Map attributes](/tableau/current/en-us/online/en-us/Img/saml_config_site_match_assertions.png)
3. Under 4\. Choose default for embedding views (optional), select the experience you want to enable when users access embedded content. For more information, see the [About enabling iFrame embedding](#enable-iframe-embedding) section below.
4. Click the Save and Continue button.

**For TCM**

1. Back in TCM, on the Authentication page, under 2\. Upload metadata to Tableau, click the Choose a file button and navigate to the SAML metadata file you downloaded from OneLogin.
    
    **Important:** If you encounter any issues with uploading the OneLogin metadata file, consider using a non-default certificate with OneLogin. To create a new certificate, from the Onelogin admin portal, select Security > Certificates. If you create a new certificate, ensure the TCM application in OneLogin uses this new certificate.
2. Continue to 3\. Map attributes and set the values as follows:
    
    1. For Username, enter Email. This is the email address the users use to sign in to TCM.  
        
        **Note:** The Email address field shown above will not appear for TCM.
    2. For Email address, enter the optional attribute value according to the IdP's documentation. This attribute is the email address where the user should receive notifications if different from username. The email address attribute is used for notifications purposes only and not used for sign-in.
    3. For Display name, select the First and last name radio button.
        
        1. For First name, enter FirstName.
        2. For Last name, enter LastName.
3. Click the Save and Continue button.

## Step 3. Configure "Tableau Cloud application" in your IdP

For Tableau Cloud, the procedure in this section will use the information from 5\. Get Tableau Cloud Metadata, under Method 2: Copy metadata and download certificate on the New Configuration page in Tableau Cloud.

For TCM, the procedure in this section will use the information from 4\. Get Tableau Cloud Metadata, under Method 2: Copy metadata and download certificate on the Authenticaiton page in TCM.

1. Back in the OneLogin portal, in the Tableau Cloud or TCM application, on the **Configuration** page, do the following:
    
    1. For Consumer URL in the OneLogin portal, paste the Tableau Cloud ACS URL value from Tableau Cloud or TCM.
    2. For Audience in the OneLogin portal, paste the Tableau Cloud entity ID value from Tableau Cloud or TCM.
    
    ![Screenshot of the Tableau Cloud SAML's New Configuration page -- step 5. Export metadata from Tableau Cloud](/tableau/current/en-us/online/en-us/Img/saml_config_onelogin2.png)
2. Navigate to the SSO page, select SHA-256 for the SAML Signature Algorithm.
3. Navigate to the Parameters and make sure the values appear as follows:
    
     
    | Tableau Cloud or TCM field | Value |
    | --- | --- |
    | Username | Email |
    | First Name | First Name |
    | Last Name | Last Name |

## Step 4: Test the SAML configuration

In OneLogin, do the following:

- Add a sample user to OneLogin and assign them to the "Tableau Cloud application".

In Tableau Cloud or TCM, do the following:

1. Add that OneLogin user to Tableau to test the SAML configuration.
    
    - To add users in Tableau Cloud, see the [Add Users to a Site](https://help.tableau.com/current/online/en-us/sites_addusers.htm) topic.
    - To add users in TCM, see [Manage Users With Tableau Cloud Manager](https://help.tableau.com/current/online/en-us/cloud_manager_users.htm) topic.
2. Do _one_ of the following:
    
    - In Tableau Cloud, on the New Configuration page, under 7\. Test configuration, click the Test Configuration button.
    - In TCM, on the Authentication page, under 6\. Test configuration, click the Test Configuration button.

We highly recommend that you test the SAML configuration to avoid any locked out scenarios. Testing the configuration helps ensure that you have configured SAML correctly before changing the authentication type of your users to SAML. To test the configuration successfully, make sure that there is at least one user who you can sign in as who is already provisioned in the IdP and added to your Tableau Cloud or TCM with SAML authentication type configured.

## Step 5: Add additional users to the SAML-enabled Tableau Cloud site or TCM

Use the steps below to add additional users to your site. The procedure described in this section is performed on the Tableau Cloud's or TCM's Users page.

1. After you complete the steps above, from the left pane, navigate to the Users page.
2. Follow the procedure described in:
    
    - [Add Users to a Site](https://help.tableau.com/current/online/en-us/sites_addusers.htm) topic for Tableau Cloud
    - [Manage Users With Tableau Cloud Manager](https://help.tableau.com/current/online/en-us/cloud_manager_users.htm) topic for TCM

## About enabling iFrame embedding

**Note:** Applies to Tableau Cloud only.

When you enable SAML on your site, you can specify how users authenticate and sign in to access views embedded in web pages. You have the following options: pop-up window or inline frame (iFrame).

- **Pop-up:** Pop-up window authentication opens the IdP's sign-in page in a separate browser window. It avoids the browser restrictions on third-party cookies and is compatible with all supported IdPs.

- **Iframe:** Inline embedding may provide a more seamless user experience when signing on to view embedded visualizations. For example, if a user is already authenticated with your identity provider and iFrame embedding is enabled, the user would seamlessly authenticate with Tableau Cloud when browsing to pages that contain embedded views. However, not all IdPs support iFrames because it's less secure so you can choose to use pop-up window instead.
    
    **Important:** IFrames can be vulnerable to a clickjack attack. _Clickjacking_ is a type of attack against web pages in which the attacker tries to lure users into clicking or entering content by displaying the page to attack in a transparent layer over an unrelated page. In the context of Tableau Cloud, an attacker might try to use a clickjack attack to capture user credentials or to get an authenticated user to change settings. For more information about clickjack attacks, see [Clickjacking](https://www.owasp.org/index.php/Clickjacking) on the Open Web Application Security Project website.

In OneLogin, do the following:

1. Open a new browser tab or window, and sign in to your OneLogin admin portal.
2. On the Settings menu, click Account Settings.
3. On the Basic page, in **Framing Protection**, select the Disable Framing Protection (X-Frame-Options) check box.