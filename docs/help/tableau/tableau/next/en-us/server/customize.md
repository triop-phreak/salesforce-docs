---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50e15e063c2236ac8f94163e84194bed0431b287c9f44bb3b4330092f6e4c6b0
title: Customize Your Server
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/customize.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f57515c55c08af7d3f2a066bc655b6a7e530db8fd8f3913e61e96fe1cc0bd37
description: Customize Tableau Server web pages with your company name, logos, language, and locale.
---
[Skip to main content](#main-content)

# Customize Your Server

You can customize the Tableau Server web pages to personalize it for your company or group. You can perform these customizations:

- Change the server name that appears in the browser tab, tooltips, and messages.
- Change the logos that appear in the web environment.
    
    For more information, see [tsm customize](https://help.tableau.com/v0.0/server/en-us/cli_customize.htm).
- Set the language used for the web environment and the locale used for views. See [Language and Locale for Tableau Server](https://help.tableau.com/v0.0/server/en-us/lang_intro.htm).
- Install custom fonts on Tableau Server and client computers that connect to Tableau Server. See [Use Custom Fonts in Tableau Server](https://help.tableau.com/v0.0/server/en-us/customize_fonts.htm).
- Add a custom note to the server sign in page. The Sign In setting lets you add text. You can optionally add a URL to make the text a link. This note will also appear if a user receives a sign in error.
    
    Custom notes do not display on Tableau Mobile. If Tableau Server is configured with [identity pools](https://help.tableau.com/current/server-linux/en-us/identity_pools.htm), the Sign In Customization note appears on both the Tableau Server landing page below all sign-in options and on the page where your initial pool (TSM configured) users enter their username and password.
    
    To set a custom note, sign in to a site on Tableau Server. On the left-side navigation pane, select Manage all sites from the drop-down site list. Select Settings and add a message to Sign In Customization.
    
    For more information, see [Server Settings (General and Customization)](https://help.tableau.com/v0.0/server/en-us/maintenance_set.htm#SignInCustom).
- Add a custom message to the welcome banner on the home page for all server users to see. The custom message can contain up to 240 characters of text and hyperlinks as well as one paragraph break. Administrators can also disable the default Tableau welcome banner for the server.
    
    To set a custom welcome banner, sign in to a site on Tableau Server. On the left-side navigation pane, select Manage all sites from the drop-down site list. Select Settings, then navigate to the Customization page.

Administrators and project leaders can also add images for projects in thumbnail view. For more information, see [Add a Project Image](https://help.tableau.com/v0.0/server/en-us/custom_projectimage.htm).

## Other articles in this section