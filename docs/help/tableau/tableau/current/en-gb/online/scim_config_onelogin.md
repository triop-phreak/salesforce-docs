---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34a96f4a7c9143cdf0cc84c05b7c62815162b9c22e35ef8f6ac8d93874412f41
title: Configure SCIM with OneLogin
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/scim_config_onelogin.md
canonical_url: https://help.tableau.com/current/online/en-gb/scim_config_onelogin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d49cb04acbee73f430d64b6185dc2ffa50a5851164a0cdb7d02d057dd57aa5d
description: Configure SCIM user and group provisioning with OneLogin.
---
[Skip to main content](#main-content)

# Configure SCIM with OneLogin

You can configure user management through OneLogin and provision groups, and assign Tableau Cloud site roles. If you’re not yet familiar with Tableau site roles and the capabilities each allows, see [Set Users’ Site Roles](https://help.tableau.com/current/online/en-gb/users_site_roles.htm).

As you complete the following steps, it might help also to have the OneLogin documentation at hand. Start with [Introduction to User Provisioning](https://onelogin.service-now.com/support?id=kb_article&sys_id=92999903db109700d5505eea4b961934 "Opens OneLogin user provisioning Help in a separate browser tab") in the OneLogin documentation.

**Notes:**

- These steps reflect a third-party application and are subject to change without our knowledge. If the steps described here do not match the screens you see in your IdP account, you can use the general [SCIM](https://help.tableau.com/current/online/en-gb/scim_config_online.htm) topic along with the IdP’s documentation.
- The configuration steps in the IdP may be in a different order from the one you see in Tableau.

## Step 1: Perform prerequisites

The SCIM functionality requires that you configure your site to support SAML, OIDC or Google single sign-on (SSO).

1. If using SAML authentication, complete the following sections in [Configure SAML with OneLogin](https://help.tableau.com/current/online/en-gb/saml_config_onelogin.htm):
    
    - [Step 1: Get started](https://help.tableau.com/current/online/en-gb/saml_config_onelogin.htm#tol-get-metadata)
    - [Configure SAML with OneLogin](https://help.tableau.com/current/online/en-gb/saml_config_onelogin.htm#add-connector-onelogin)
2. If using OIDC authentication, complete [Configure Tableau Cloud or TCM for OpenID Connect](https://help.tableau.com/current/online/en-gb/openid_auth_server_config.htm).
3. After you finish the steps in these two sections, remain signed in to both the OneLogin portal and Tableau Cloud, with the following pages displayed:
    
    - In Tableau Cloud, the Settings > Authentication page.
    - In the OneLogin portal, the Configuration page.

## Step 2: Enable SCIM support

Use the following steps to enable SCIM support with OneLogin. See also the [Notes and limitations for SCIM support with OneLogin](#onelogin-support-notes) section below.

**Note:** Remember to click Save in the upper right corner of the OneLogin portal after making configuration changes.

### In Tableau Cloud

1. Sign in to your Tableau Cloud site as a site administrator, and select Settings > Authentication.
2. Do the following:
    
    1. On the Authentication page, under System for Cross-domain Identity Management (SCIM), click the **New Configuration** button.
    2. In the New SCIM Configuration dialog box, do the following:
        
        1. Enter a name for the SCIM configuration.
        2. Copy the Base URL to use in your IdP's SCIM settings.
        3. From the Authentication drop-down, select the authentication configuration to associate with SCIM.
        4. Click **Save**.
            
            **Note:** This populates the SCIM token section.
            
            ![A new SCIM configuration](/tableau/current/en-gb/online/en-gb/Img/scim_config_new.png)
    3. Under SCIM token, do the following:
        
        1. Click the New Secret button.
        2. In the New Secret dialog box, click the New Secret button again. A newly generated secret will be displayed.
            
            ![](/tableau/current/en-gb/online/en-gb/Img/scim_config_newsecret_newsecret.png)
        3. Copy the secret and store it in a safe location.
            
            **Important:**
            
            - If you close the SCIM configuration before you can add the secret to your IdP's SCIM settings, you can edit SCIM configuration but will be required to click New Secret again to generate a new secret.
            - The secret is tied to the Tableau site administrator user who created the SCIM configuration. If that user’s site role changes or the user is no longer a member of the site, the secret becomes invalid. In this case, another site administrator can generate a new secret for the existing SCIM configuration and add it to the IdP's SCIM settings or create a new SCIM configuration ensuring the base URL and secret is added to the IdP's SCIM settings.
            
            ![](/tableau/current/en-gb/online/en-gb/Img/scim_config_secret.png)
        4. Click **Close**.

### In OneLogin

1. In the OneLogin portal, on the Configuration page, do the following:
    
    - For API Status, click Enable.
    - For SCIM Bearer Token, paste the Tableau Cloud SCIM secret token you copied earlier.
    - For SCIM Base URL, copy and paste the Base URL shown in the Tableau Cloud SCIM settings.
        
        ![Image of the OneLogin portal's Configuration page](/tableau/current/en-gb/online/en-gb/Img/scim-onelogin-portal-configure.png)
2. On the Provisioning page, do the following:
    
    - Select Enable provisioning.
    - Select Suspend for When users are deleted in OneLogin, or the user's app access is removed, and perform the below action.
        
        ![Image of the OneLogin portal's Provisioning page set for Tableau Cloud](/tableau/current/en-gb/online/en-gb/Img/scim-onelogin-portal-provisioning.png)
3. Click Save.
4. (Optional) On the Parameters page, map SCIM Username to the Email attribute. If you don’t map SCIM Username to an attribute in email address format, you’ll have to manually populate this field for each user as part of the provisioning process.
    
    An error is displayed when provisioning users if the mapped value doesn’t contain the user email address.

If you want to complete the steps for provisioning users and groups, stay signed in to the OneLogin portal and proceed to the next section.

## Step 3: Provision users and groups

OneLogin gives you a number of ways by which you can assign user attributes such as groups or site roles. You can apply them at the Tableau Cloud app level, create mapping rules or apply them manually to individual users.

Before you begin, it's important to note the OneLogin concept of groups operates differently from that of the Tableau concept of groups. In OneLogin, groups function as security boundaries to apply specific security policies to users. Because of this, users can only belong to one group at a time.

Additionally, OneLogin uses roles as a container for applications that different user cohorts can access. Once you assign users a role, you grant them access to all the applications included in the role. This is similar to the Tableau concept of groups. Users can have multiple roles in OneLogin, which can be mapped to a target application group, such as Tableau Cloud.

**Note:** The following steps assume that you are signed in to the OneLogin portal and Tableau Cloud app. These steps provide some Tableau-specific information that you can use with the OneLogin documentation for mapping group and site role attributes to users.

### Provision a user

Use the following steps to provision individual users to Tableau Cloud through the OneLogin portal.

1. Go to the Users tab and select the user you want to provision. This opens the user settings page.
2. From the left navigation menu, select Applications.
3. On the Applications page, click the plus (+) icon to provision the user for your Tableau Cloud application, and then click Continue.
4. Enter the appropriate Tableau Cloud site role for the user in the Site Role field. For more information about site roles, see [Set Users’ Site Roles](https://help.tableau.com/current/online/en-gb/users_site_roles.htm).
5. Click Save.

### Provision multiple users with OneLogin roles

You can provision multiple users to Tableau Cloud by assigning roles in OneLogin. Users can be added to roles manually or automatically using mappings.

To add users to a role:

1. Go to Users > Roles, and select an existing role or create a New Role. For more information, see the OneLogin article [Roles](https://onelogin.service-now.com/support?id=kb_article&sys_id=ea03f767db889c54d5505eea4b961950&kb_category=fdf52dfcdbd45340d5505eea4b96192b).
    
    The following example shows the role “Sales” that we’ll use as a group in Tableau Cloud later on.
    
    ![Map login conditions by user.](/tableau/current/en-gb/online/en-gb/Img/scim-onelogin-role-example.png)
2. On the Applications page, assign the role access to the Tableau Cloud application. This should provision the associated users to the application automatically.
3. On the Users page, you can add users to a role manually by entering their first and last name, or add a mapping to automatically add users to a role based on specific attributes – such as their Active Directory group, for example.
    
    ![Map login conditions by role and department.](/tableau/current/en-gb/online/en-gb/Img/scim-onelogin-mapping-example.png)
4. After adding users to roles, we recommend you create rules within the application to assign the appropriate Tableau Cloud site role based on the OneLogin role. For more information, see the OneLogin article [Configure Apps](https://onelogin.service-now.com/support?id=kb_article&sys_id=9a6708241b7b38106a0b40c8cc4bcb4f&kb_category=e9866930db185340d5505eea4b9619b7).
    
    In the image below, users with the ‘Sales’ role will be assigned the Creator site role in Tableau Cloud. Likewise, users with the “Marketing” role will be assigned the Viewer site role.
    
    ![SSO rule settings for Tableau Cloud.](/tableau/current/en-gb/online/en-gb/Img/scim-onelogin-rules-example.png)

### Add users to existing Tableau Cloud groups

Import Tableau Cloud groups into OneLogin and specify the groups you want to be selected by default in the user provisioning dialog.

1. On the Parameters page, click Groups, and select the Include in User Provisioning check box.
2. Go to the Provisioning page, and in the Entitlements section, click Refresh.
    
    This imports the groups from Tableau Cloud.
3. Go back to the Parameters page, and then select the groups that you want to show as selected values in the user provisioning dialog.
    
    ![A form for editing field groups.](/tableau/current/en-gb/online/en-gb/Img/scim-onelogin-group-provision.png)
4. To change group membership, go to the Users page, select a user, and in the Groups section, modify the available and selected values.

You can also create mappings that put users into groups automatically, based on conditions you define. For more information, see the OneLogin article [Mappings](https://onelogin.service-now.com/support?id=kb_article&sys_id=95f649acdb285890d5505eea4b961904 "Link opens article in the OneLogin help centre in a new browser tab.").

### Create groups in Tableau Cloud from OneLogin

Use the following steps to create Tableau Cloud groups based on attributes in OneLogin mappings. For example, creating a group in Tableau Cloud based on user roles.

1. Go to Applications, select the Tableau Cloud application and then Rules.
2. On the Rules page, click Add Rule to open the edit mapping window.
3. Under Actions, select Set Groups from the drop-down menu, and then select Map from OneLogin.
    
    The conditions field with value that matches uses regular expressions. If you want to create a group in Tableau Cloud that matches the role name in OneLogin, type `.*` in the text field.
    
    ![A form for editing the mapping of an application.](/tableau/current/en-gb/online/en-gb/Img/scim-onelogin-editmapping.png)

### Assign Tableau site roles

By default, users are assigned the Viewer site role, which occupies a **Viewer** licence type.

Whatever method you use in OneLogin to assign site roles, at some point you need to enter the site role name into a text box. For the allowed values you can type, see [Valid Tableau site role values](#site-role-values-onelogin-provision) below.

Here are some of the ways you can assign site roles

For individual users:

1. On the Users page, select the user and then navigate to the Applications tab. Select the corresponding Tableau Cloud application.
2. In the user settings, type the site role name in the Site Role text box.

For a set of users:

1. On the Parameters page, click Site Role, and then, for Value, select one of the options for assigning the site role attribute
    
    For example:
    
    - If all users have the same site role, select Macro and enter the site role name.
    - If the OneLogin user directory contains the site role, select the corresponding attribute.
2. On the Rules page, create a rule that maps a role to a particular role in Tableau Cloud.

When you’re done assigning the site role, click Save.

### Valid Tableau site role values

On the Provisioning page in your OneLogin portal, the Site Role values you can enter are based on current or legacy licence roles.

- **Current licence roles** include the following site role values:
    
    Creator, Explorer, ExplorerCanPublish, ReadOnly, ServerAdministrator, SiteAdministratorExplorer, SiteAdministratorCreator, Unlicensed or Viewer.
- **Legacy (pre-v2018.1) licence types** come with the following site roles:
    
    Interactor, Publisher, ServerAdministrator, SiteAdministrator, Unlicensed, UnlicensedWithPublish, Viewer or ViewerWithPublish

To learn the effects of changing user attributes, or how to reset individual user attributes you changed manually, see the OneLogin article [Provisioning Attributes: the Effect of Defaults, Rules and Manual Entry](https://onelogin.service-now.com/support?id=kb_article&sys_id=6ea91d03db109700d5505eea4b96199a "Opens the OneLogin Help article in a new browser tab").

## Notes and limitations for SCIM support with OneLogin

- You must add a separate Tableau Cloud app for each site you want to manage using SCIM.
- When deprovisioning or removing an existing user from the Tableau Cloud application in OneLogin, the user is converted to an Unlicensed site role in Tableau Cloud in case they own any content assets. If the user does own content, you must first reassign ownership of those content assets before you can manually delete the user in Tableau Cloud.
- Use of SCIM with [Grant Licence on Sign-in](https://help.tableau.com/current/online/en-gb/grant_role.htm) is unsupported and may result in incorrectly provisioned site roles for users or groups.