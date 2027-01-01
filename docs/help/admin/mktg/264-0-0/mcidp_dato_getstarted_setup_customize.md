---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 343a61a5eb0e2068300b4d9e0c32cc7eedf655f0b15934a359422f601664c7f3
title: Customize Your Account in MDP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_dato_getstarted_setup_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_dato_getstarted_setup_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aeeeda1b3705f940965e7002ea3daf4a4ab9349a71df6b275ebece2733d97897
description: After an account is created, you can customize it with your logo and specify access settings.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Customize Your Account in MDP

After an account is created, you can customize it with your logo and specify access settings.

Some fields are disabled as they are defined according to your license. For any questions, reach out to your Marketing Cloud Intelligence Data Pipelines representative.

1. On the right side of the navigation bar, click the dropdown arrow and select the **Account Settings** gear icon.
2. Under **General**, enter the following information:
    
    - Your account name.
    - Select your country.
    - Upload a logo.
3. Under Settings, enter the following information:
    
    - Select your culture. This affects how numbers appear in the system.
    - Currency shows the the default currency for your workspace.
    - **Admins manage user access by default** - Select this checkbox to allow admins to edit user settings.
    - **User Password Expiration Days** - Set the number of last saved passwords, meaning a new password can’t match the last number of passwords that were used.
    - **Default Data Source Authentication Settings** - Specify whether the data source is public or private to determine the sharing level a new data source receives when added to the workspace.
    - **Require Multi-Factor Authentication** - if you want all account users to use multifactor authentication.
    - **Hide Account Analytics User Level Data** - to hide the user activity section and any user-specific tracking data within account analytics.
    - **Session Timeout** \- Define the number of minutes of inactivity after which the user is logged out.
    - **Timezone** - Select your time zone.
4. Under **Premium Modules**, enter the following information:
    
    - **Remove Account/Workspace Notion from Reports** - to remove the name of the account or workspace from reports.
5. Configure and enable the help menu links in the platform. The help menu appears at the top right of the navigation bar. Your changes are reflected in the help menu after refreshing the page.

- **[Set the Currency and Date Format at the Account Level](https://help.salesforce.com/s/articleView?id=mktg.mcidp_dato_getstarted_customize_currency_set.htm&release=264.0.0&type=5)**  
    You can specify how to display dates and numbers based on the country. When you set the currency at the account level, it’s applied to all the workspaces.