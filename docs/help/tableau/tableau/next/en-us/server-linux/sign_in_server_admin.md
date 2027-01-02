---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ccd84df64c2073aa7ba10d2cc74634c653888736fa5c522ba815945304500d1c
title: Sign in to the Tableau Server Admin Area
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/sign_in_server_admin.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/sign_in_server_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28500703b30939f0abc01c3aa45ef84cc419ec61f896af9dc90950b92b6a2f39
description: Sign in to the Tableau Server admin area as a server administrator.
---
[Skip to main content](#main-content)

# Sign in to the Tableau Server Admin Area

As a server administrator on Tableau Server, you can access admin settings to configure sites, users, projects, and to do other content-related tasks.

If you want to change server settings such as processor, caching, authentication, distributed deployment, and other related configurations, see [Sign in to Tableau Services Manager Web UI](https://help.tableau.com/v0.0/server-linux/en-us/sign_in_tsm.htm).

If you are running Tableau Desktop and want to sign in to Tableau Server to publish or access content and data sources, see [Sign in to Tableau Server in Tableau Desktop](https://help.tableau.com/current/pro/desktop/en-us/sign_in_server.htm).

Here's how to sign in to the Tableau Server admin pages:

1. Open your browser and enter the server URL. Here are some examples of what the URL might look like:
    
    `http://localhost/` (if you're working directly on the server computer)
    
    `http://MarketingServer/` (if you know the server's name)
    
    `http://10.0.0.2/` (if you know the server's IP address)
    
    If the server is _not_ using port 80, you need to include the port number in the URL, as in these examples:
    
    `http://localhost:8000/`
    
    `http://MarketingServer:8080/`
    
    `http://10.0.0.2:8888/`
    
    ... where `8000` or `8080` or `8888` is the port that you configured.
    
    Tableau Server displays one of the following pages depending on whether [identity pools](https://help.tableau.com/v0.0/server-linux/en-us/identity_pools.htm) are configured:
    
    - When no identity pools are configured, a page where you can enter a user name and password.
        
        ![The Tableau sign-in screen with fields for username and password.](/tableau/next/en-us/server-linux/en-us/Img/idpools_no_landing_page.png)
    
    - When identity pools are configured, the Tableau Server landing page with primary (initial pool (TSM configured)) and secondary (identity pools) sign-in options.
        
        ![The Tableau sign-in landing page with separate options for general contractors and consultants to sign in.](/tableau/next/en-us/server-linux/en-us/Img/idpools_landing_page.png)
2. Enter the credentials for the server administrator that you created when you finished installing Tableau Server.
    
    You're then taken to the main page of the Default site, and you're ready to create users, sites, and manage content.

## Reset the server administrator account and password

If you have lost the password for the initial server administrator account run the following commands:

1. [tsm reset](https://help.tableau.com/v0.0/server-linux/en-us/cli_reset_tsm.htm).
2. `tabcmd initialuser`. See [initialuser](https://help.tableau.com/v0.0/server-linux/en-us/tabcmd_cmd.htm#initialu).

## Other articles in this section