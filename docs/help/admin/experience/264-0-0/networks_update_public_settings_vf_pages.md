---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b47c571813a9fe1bed63951b20ac3fd40d3d6bea38e35eee95d2291eda7f6c5
title: Update Public Accessibility Settings for Standard Visualforce Pages of Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_update_public_settings_vf_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_update_public_settings_vf_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e323c6bc99ed06760414103757b1357dda8922602a1e51f079a492b7ddef3ac
description: Review the public accessibility settings of your standard Visualforce pages that are associated with your Experience Cloud site, and update them as needed.
products:
  - Experiences
release: "264"
---
# Update Public Accessibility Settings for Standard Visualforce Pages of Your Experience Cloud Site

Review the public accessibility settings of your standard Visualforce pages that are associated with your Experience Cloud site, and update them as needed.

If you’re performing this review on an Experience Cloud site that is live, assess the impact in a sandbox first before changing anything in production.

1. From Setup, in the Quick Find box, enter Digital Experiences, and select **Digital Experiences** | **All Sites**.
2. Next to the site that you want to access, click **Workspaces** | **Administration** | **Pages** | **Go to Force.com**.
    
    All the pages in the Site Visualforce Pages section are public facing. If your business case calls for all those pages to be public, you can finish your audit here. If not, change the access settings.
3. To edit a page’s public access settings, in the Site Visualforce Pages section, click **Edit**. The Enabled Visualforce Pages column lists all the public-facing pages. Move pages in and out of the column to change their public accessibility, and then save.
    
    If you already use the Experience Builder pages for login and registration, don’t enable public access to SiteLogin, ForgotPassword, SiteRegister, or CommunitiesSelfReg. However, if your site uses Visualforce pages for login or registration, make sure those pages are publicly exposed.

Check the Visualforce pages every time you create an Experience Cloud site. Have a process in place to apply changes as you implement new sites.