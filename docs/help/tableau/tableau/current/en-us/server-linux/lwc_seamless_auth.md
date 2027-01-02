---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d909e6676501ef6cf22e8c5dabbd70cb28728fb545d79a2118c7bff2b606c75b
title: Configure Tableau Lightning Web Components and Single Sign-On (SSO) with Token Authentication
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/lwc_seamless_auth.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/lwc_seamless_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f66ebe68c43c4b8fb01709f33cb0607a805b162f3b9e369026ea2561ccc8e844
description: Configure Tableau Lightning web components and SSO with token authentication.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Configure Tableau Lightning Web Components and Single Sign-On (SSO) with Token Authentication

Tableau Lightning web components (LWC) allow Salesforce customers to drag and drop Tableau views and Tableau Pulse metrics onto Salesforce Lightning pages.

- The Tableau View component allows you to add embedded views from Tableau Cloud or Tableau Server.
- The Tableau Pulse component allows you to add embedded Tableau Pulse metrics from Tableau Cloud.

Tableau LWC seamless authentication allows you to view Tableau content using connected app trusted tokens without signing in. Seamless authentication is optional for Tableau View LWC, and is required for Tableau Pulse LWC.

> [!IMPORTANT]
> 
>   
> • [Salesforce Console](https://help.salesforce.com/s/articleView?id=sf.console2_about.htm&type=5) apps do not support the use of Tableau Lightning web components.  
> • Case Record pages do not support the use of Tableau Lightning web components with Chatter emails.

## Add Trusted URL

The Tableau view or Pulse URL that you want to add to your Lightning page must be added as a Trusted URL.

1. From your Salesforce app, select the gear in the top-right corner, and then select Setup.
2. On the left navigation pane, enter “Trusted URLs” in the Quick Find search bar.
3. Select the Trusted URLs settings page.
4. Select New Trusted URL.
5. Enter an API Name and URL, following the instructions on the settings page. **Note**: The URL must begin with https://
6. For CSP Context, select All.
7. For CSP Directives, check all boxes.
8. Select Save.

## Turn on seamless authentication for Tableau LWCs

Tableau View and Tableau Pulse LWCs are available in the Lightning App Builder without any configuration. However, Tableau Pulse LWC requires token authentication to function.

### Configure Salesforce settings

The following steps only need to be completed one time by a Salesforce admin:

1. From your Salesforce app, select the gear in the top-right corner, and then select Setup.
2. On the left navigation pane, enter “Tableau” in the Quick Find search bar.
3. Select the Tableau Embedding settings page.
4. Select the checkbox for Turn on token-based single sign-on authentication.
    
    **Note**: This box must be checked to configure the Tableau Pulse LWC. For the Tableau View LWC, you can choose not to set up token authentication and instead sign in manually when the component loads.  
      
    To use Tableau View LWC on Mobile, you must turn on token-based authentication and set up seamless authentication.
5. For Select Tableau User Identity field, set an org-level user field to authenticate the user in Tableau. You must select the Salesforce user field that corresponds with the Tableau username. The dropdown shows the field value for the current user, or null if no value is defined. If none of the user fields match the Tableau username, select an empty field (for example, Federation ID or a custom field). Then, populate the empty field with the Tableau username for your users.
    
    **Note**: The Tableau User Identity field setting applies to all users and doesn’t need to be set on an individual basis.
6. Save your changes.
7. If you're the Tableau admin, keep the Salesforce settings Tableau Embedding tab open while you configure Tableau settings in the next section. If you aren’t the admin, share the Issue URL and JWKS URI with your Tableau admin.

> [!TIP]
> 
> The Tableau User Identity field setting applies to all users and doesn’t need to be set on an individual basis.

### Configure Tableau settings

In one tab, open the Tableau Embedding settings page in your Salesforce org. In another tab, go to your Tableau site and follow these instructions to set up the Connected App.

For Tableau Server, follow these steps:

1. As a Tableau Server admin, sign in to the Tableau Services Manager (TSM) web interface.
2. Navigate to User Identity & Access, and then select the Authorization Server tab.
3. Select the checkbox for Enable OAuth access for embedded content.
4. Enter the Issue URL and JWKS URI, which you can find on the Salesforce org Tableau Embedding settings page. Use the Copy button on the Salesforce org settings page to copy the Issuer URL value, and then paste it into the TSM web interface. Repeat this process for the JWKS URI value.

**Note**: The JWKS URI field is marked as optional in the TSM web interface, however this value is required to use Tableau LWC seamless authentication. Tableau Server needs to be able to reach the JWKS URI for seamless authentication to succeed.

6. Select Save Pending Changes.
7. Select Pending Changes in the upper-right corner of the page, and then select Apply Changes and Restart to stop and restart Tableau Server.

For more information, see [Register your EAS with Tableau Server](https://help.tableau.com/current/server/en-us/connected_apps_eas.htm#step-2-register-your-eas-with--tableau-server).

For Tableau Cloud, follow these steps:

1. Open the Tableau Settings page, and then choose the Connected Apps tab.
2. From the New Connected App dropdown, select OAuth 2.0 Trust.
3. On the Create Connected App dialog, enter the Issue URL and JWKS URI, which you can find on the Salesforce org Tableau View Embedding settings page. Use the Copy button on the Salesforce org settings page to copy the Issuer URL value, and then paste it into the Tableau settings page. Repeat this process for the JWKS URI value.

> [!IMPORTANT]
> 
> The Create Connected App dialog notes the JWKS URI field as optional, however this value is required to use Tableau LWC seamless authentication.

5. Select the checkbox for Enable connected app.
6. Select Create.

**Note:** The Connected App is named External Authorization Server.

For more information, see [Register your EAS with Tableau Cloud](https://help.tableau.com/current/online/en-us/connected_apps_eas.htm?_gl=1*1rfpjn7*_ga*NDAxMzE5Mi4xNjg5ODczMzE5*_ga_8YLN0SNXVS*TmVlZHMgR1RNIENvbmZpZ3VyYXRpb24uMi4xLjE2ODk4ODkwMDAuMC4wLjA.#step-2-register-your-eas-with--tableau-cloud).

If you want to create a host mapping for this site, leave the Connected Apps tab open. You can use the URL for this page and the Copy Site ID button to populate the host mapping fields in the following section.

## Allow capture of user attributes

**Note:** User attribute functions are supported with Tableau Server version 2025.1 and later.

To leverage [user attribute functions](https://help.tableau.com/current/online/en-us/lwc_uaf.htm) with Tableau LWCs, you must enable access in authentication workflows.

1. Open the Tableau Settings page, and then choose the Authentication tab.
2. Navigate to the Control User Access in Authentication Workflows section.
3. Select the checkbox for Enable capture of user attributes in authentication workflows.

## Set up or edit host mapping

When setting up Tableau LWC, it’s important to understand how host mapping and Site IDs work, as well as how authentication options affect configuration.

Host mapping is optional, but it is a useful feature for first-time users because it allows users to avoid entering a Site ID in the component panel. Essentially, it maps a specific Tableau site to its corresponding Site ID, so when someone embeds a view from a site with an existing host mapping, they do not need to manually enter the Site ID. When both host mapping and a Site ID are specified, host mapping takes precedence.

For authentication:

- **Tableau server-wide authentication** should not add a Site ID automatically.
- **Tableau site-wide authentication** should add a Site ID to ensure proper access.

Follow these steps to create or edit a host mapping.

### Create a new host mapping

1. From your Salesforce app, select the gear in the top-right corner, and then select Setup.
2. On the left navigation pane, enter “Tableau” in the Quick Find search bar.
3. Select the Tableau Embedding settings page.
4. From the Tableau Host Mapping section, select Create New.
5. Fill in the host mapping details:
    
    1. **Tableau site URL**: Enter a URL for the Tableau site that you want to map. The URL should contain the site name, unless it’s an on-prem installation using the Default site.
        
        Tableau Site URLs should like one of the following:
        
        - `https://<CloudPOD>.online.tableau.com/#/site/SITENAME/`
        - `https://<CloudPOD>.online.tableau.com/#/site/SITENAME/Home`
        - `https://<CloudPOD>.online.tableau.com/#/site/SITESAML/connectedApplications`
    2. **Tableau site ID**: Enter the site ID for the Tableau site that you want to map. You can use the Copy Site ID button on the Connected App settings page or on the Share dialog.
    3. **Tableau site host type**: Select either Tableau Cloud, Tableau Server (site-level EAS), or Tableau Server (server-wide EAS).
    
    **Note**: If you want to create a host mapping for this site, leave the Connected Apps tab open. You can use the URL for this page and the Copy Site ID button to populate the host mapping fields in the following section.
6. Select Save. Or, if you want to return to the Tableau Embedding settings page without saving, select Cancel.

### Edit a host mapping

**Note**: If you’ve saved host mappings from before version 254.10, you must update the Tableau host type. For more information and for remediation instructions, see [Update the host type for saved Tableau host mappings](#Update).

You can update the site ID and host type for an existing mapping. If you need to change the site URL, delete the existing mapping, and then create a new one with the correct URL.

1. From the Salesforce app Tableau Embeddings settings page, select Edit next to an existing host mapping.
2. Edit the Tableau site ID or Tableau site host type fields as needed.
3. Select Save. Or, if you want to return to the Tableau Embedding settings page without saving, select Cancel.

## Create user attribute claims definitions

You can leverage User Attribute Functions (UAF) with your Tableau View and Pulse Lightning web components (LWC) to surface specific data based on the attributes of the user looking at a visualization. For more information, see [Leverage User Attribute Functions (UAF) with Tableau Lightning Web Components](https://help.tableau.com/current/online/en-us/lwc_uaf.htm).

## Add Tableau LWCs to a Lightning page using Lightning App Builder

Tableau LWCs are available on App, Home, and Record Lightning pages only. For more information about Lightning page types and using the Lightning App Builder, see Lightning App Builder in Salesforce Help.

**Note:** Case Record pages do not support the use of Tableau Lightning web components with Chatter emails.

To add a Tableau View or Tableau Pulse LWC to an existing Lightning page, follow these steps:

1. Navigate to the Lightning page that you want to edit.
2. Select the gear icon in the top right.
3. Select Edit Page.
4. Proceed to the **Add a Tableau LWC to a Lightning page** section below.

To add a Tableau View or Tableau Pulse LWC to a new Lightning page, follow these steps:

1. From your Salesforce app, select the gear in the top-right corner, and then select Setup.
2. On the left navigation pane, enter “Lightning App Builder” in the Quick Find search bar.
3. Select the Lightning App Builder setup page.
4. Select New.
5. Select the page type that you want to create. Tableau LWCs are available on App, Home, and Record pages.
6. Select Next.
7. Enter a name and select a layout for the new page, and then select Done.

### Add a Tableau LWC to a Lightning page

1. From the Components list on the left side of the page, drag and drop the Tableau View or Tableau Pulse component onto the page.
2. Configure the LWC:
    - [Configure a Tableau View Lightning Web Component](https://help.tableau.com/current/online/en-us/lwc_tableau_view.htm)
    - [Configure a Tableau Pulse Lightning Web Component](https://help.tableau.com/current/online/en-us/lwc_tableau_pulse.htm)

### Save and activate the page

1. When you’ve finished adding and configuring a Tableau View or Tableau Pulse LWC, select Save.
2. If you’ve created a new page, you are prompted to activate the page so that it’s visible to users. Select Activate.
3. On the Page Settings tab of the Activation page, enter a name, choose an icon, and select your visibility preference.
4. (Optional) On the Lightning Experience tab of the Activation page, you can add the page to various Lightning Experience Apps.
5. (Optional): On the Mobile Navigation tab of the Activation page, you can add the page to the Mobile Navigation Menu.
6. Select Save.

## Composable Tableau Lightning Web Component

The Tableau Lightning Web Component is now composable, allowing it to be embedded within custom Lightning Web Components and more flexible page layouts.

This enables developers to incorporate Tableau visualizations as part of larger, custom-built experiences in Salesforce, rather than being limited to standalone placement on a page. The component can be used within other LWCs and dynamically rendered based on application logic.

When using the Tableau LWC in a composable context, ensure that all required configurations for seamless authentication are still in place, including:

- Connected App configuration
- Trusted URLs
- JWT authentication settings
- Host Mapping and User Attribute Function (UAF) configuration

Composable usage follows the same authentication and data access patterns as standard usage.

## Embed multiple Tableau views

You can embed more than one Tableau view on a Salesforce Lightning page as long as all views come from the same site. Tableau only supports a single session, and that session is specific to the site. The most recently granted session will wipe out the previous one.

To embed Tableau views from multiple sites, you must create a separate Lightning page that is site-specific.

## Tableau LWC single sign-on for Mobile

**Note:** Tableau View and Pulse LWCs are available on iOS 17.2.1+.

Consider the following best practices to prevent issues for mobile users:

- Lightning page type: Mobile users can access App Pages and Record Pages, but not Home Pages.  
    
    **Note:** Record Pages must be associated with a specific type of record.
- If you use the same page for both desktop and mobile users, select Activation to verify that the Lightning page is set as the Org Default for both desktop and phone form factors.
- Consider creating separate Lightning pages for desktop and mobile to provide a tailored visual experience. The height for the Tableau View component is fixed and won’t dynamically adjust to different screen sizes.
- To add a scroll bar to a view, select Show Toolbar from the Tableau View component properties pane.
- For the App Page type, select Activation, and then select the Lightning Experience tab. Add your page to the LightningBolt list to make the page easier to find on mobile.
- On mobile, iOS blocks cross-site traffic by default. Open your mobile settings, select Salesforce settings, and then turn on Allow Cross-Website Tracking. For more information, see [Enable cross-website tracking](https://help.salesforce.com/s/articleView?id=sf.branded_apps_cross_site_tracking.htm&type=5).

## Troubleshooting Tableau LWC SSO with Token Authentication

### Update the host type for saved Tableau host mappings

If you’ve saved host mappings from before version 254.10, you must update the Tableau host type.

1. On the Tableau Embedding settings page, verify that your saved host mappings have one of the following Tableau host types: Tableau Cloud, Tableau Server (server-wide EAS), or Tableau Server (site-level EAS).
2. If the mapping has some other Tableau host type (for example, TABLEAU\_CLOUD or TABLEAU\_SERVER), select Edit to edit the host mapping.
3. On the Edit Tableau Host Mapping page, select the appropriate setting from the Tableau site host type dropdown, and then select Save.
4. Repeat steps 1-3 for all saved mappings as necessary.

### Verify the Salesforce and Tableau configuration

1. Verify that the Issuer URL and JWKS URI values match in both Salesforce and Tableau Settings and that JWKS URI ends with id/keys.
    
    - For Tableau Cloud, open the Salesforce Settings Tableau Embedding page in one tab. In another tab, open the Tableau Settings Connected Apps tab. On the Connected Apps tab, select External Authorization Server, and then select Edit. Verify that the Issuer URL and JWKS URI values match and that the JWKS URI ends with id/keys.
    - For Tableau Server, open the Salesforce Settings Tableau Embedding page in one tab. Then, sign in to the Tableau Services Manager (TSM) web interface, navigate to User Identity & Access, and then open the Authorization Server tab.
2. Verify Host Mapping: If you’ve saved a host mapping, verify that it has the correct site ID and host type.

### Verify the JWT token

In the Tableau View Lightning web component property editor, select Debug Mode to verify that the JWT token is working as expected.

1. Open the console logs and copy the token.
2. Go to the [jwt.io](https://jwt.io/) website and paste the token into the Encoded field.
3. Verify the following:

- The subject (“sub”) matches the Tableau username.
- For Tableau Cloudand Tableau Server (site-level EAS), the audience (“aud”) is “tableau: {site ID}”.  
    For Tableau Server (server-wide EAS), the audience (“aud”) is “tableau”.
- The scope (“scp”) includes both “tableau:views:embed” and “tableau:insights:embed”.
- The issuer (“iss”) EAS server is accurate.

### Verify page activation

Sometimes, a user creates a Lightning page, but it hasn’t been activated or assigned anywhere, so users can’t find it. Select Activation to verify that the Lightning page is set as the Org Default for the intended form factors.

> [!TIP]
> 
> When debugging, it’s helpful to drag and drop a Rich Text component onto your page. Add a brief description of the page type and the view URL that you’re trying to embed. This allows you to be sure that the page being viewed by the end user is the page that the admin is editing.

### Confirm that Tableau View LWC is working without seamless authentication (Tableau View LWC only)

1. From the Tableau View pane on your Lightning page, clear the checkbox for Enable Single Sign-On, and then save the changes.
2. For Tableau Server, verify that the Site ID field is empty.
3. If you’re signed in to Tableau in another tab, sign out. Ensure that navigating to the View URL redirects you to the Tableau sign-in page. Do not sign in.
4. Navigate to the Lightning page. The Tableau View LWC should display a Sign in to Tableau button.
5. Select Sign in to Tableau, and then enter your Tableau credentials to sign in.  
    **Note**: If the view doesn’t load, this indicates a broader issue with authenticating to Tableau.

### Error: LWC component version no longer supported (Tableau View LWC only)

To resolve this error, follow these steps:

1. In the Components list, search for “Tableau”, and then drag and drop a new Tableau View component onto the page.
2. Copy all properties from the Tableau View pane for the old component over to the new component.
3. Select the delete icon on the old component.

### Error: To enable Tableau Pulse LWC, please reach out to your Salesforce admin to configure seamless authentication for Tableau (Tableau Pulse LWC only)

To resolve this error, follow the steps on this page to **Turn on seamless authentication for Tableau LWCs**.

## See Also

[Troubleshoot Connected Apps](https://help.tableau.com/current/online/en-us/connected_apps_troubleshoot.htm#)

[Register EAS to Enable SSO for Embedded Content](https://help.tableau.com/current/server/en-us/connected_apps_eas.htm)