---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f429d51a95b9cdfb8664ebcf27115660f429ce1a2c9ae49dee3fefee526392f
title: Customise Your Server
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/customize.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a8fe647a0da2db61843068b42d7de42390cc34f785156cbc27f157cc4cf1691
description: Customize Tableau Server web pages with your company name, logos, language, and locale.
---
[Skip to main content](#main-content)

# Customise Your Server

You can customise the Tableau Server web pages to personalise it for your company or group. You can perform these customisations:

- Change the server name that appears in the browser tab, tooltips and messages.
- Change the logos that appear in the web environment.
    
    For more information, see [tsm customise](https://help.tableau.com/current/server-linux/en-gb/cli_customize.htm).
- Set the language used for the web environment and the locale used for views. See [Language and Locale for Tableau Server](https://help.tableau.com/current/server-linux/en-gb/lang_intro.htm).
- Install custom fonts on Tableau Server and client computers that connect to Tableau Server. See [Use Custom Fonts in Tableau Server](https://help.tableau.com/current/server-linux/en-gb/customize_fonts.htm).
- Add a custom note to the server sign in page. The Sign In setting lets you add text. You can optionally add a URL to make the text a link. This note will also appear if a user receives a sign in error.
    
    Custom notes do not display on Tableau Mobile. If Tableau Server is configured with [identity pools](https://help.tableau.com/current/server-linux/en-gb/identity_pools.htm), the Sign In Customisation note appears on both the Tableau Server landing page below all sign-in options and on the page where your initial pool (TSM configured) users enter their username and password.
    
    To set a custom note, sign in to a site on Tableau Server. On the left-side navigation pane, select Manage all sites from the drop-down site list. Select Settings and add a message to Sign In Customisation.
    
    For more information, see [Server Settings (General and Customisation)](https://help.tableau.com/current/server-linux/en-gb/maintenance_set.htm#SignInCustom).
- Add a custom message to the welcome banner on the home page for all server users to see. The custom message can contain up to 240 characters of text and hyperlinks as well as one paragraph break. Administrators can also disable the default Tableau welcome banner for the server.
    
    To set a custom welcome banner, sign in to a site on Tableau Server. On the left-side navigation pane, select Manage all sites from the drop-down site list. Select Settings, then navigate to the Customisation page.

Administrators and project leaders can also add images for projects in thumbnail view. For more information, see [Add a Project Image](https://help.tableau.com/current/server-linux/en-gb/custom_projectimage.htm).

## Other articles in this section