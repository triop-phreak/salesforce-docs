---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 833ea35ab683fc8d2b78d985b7a29c01757f97879ca246d275c740b609d5191e
title: Creating Custom JavaScript and CSS for Adobe Experience Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_creating_custom_javascript_and_css_for_adobe_experience_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_creating_custom_javascript_and_css_for_adobe_experience_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b004c417f0be24ce7a9cd5b7c7b135edc071e26923197415663318738b9bff3
description: For the managed package runtime, in Adobe Experience Manager, client-side code such as stylesheets and JavaScript are handled by a system of Client Libraries. To simplify customization, we have included a clientlib that is loaded by the Omniscript components. This removes the need for customers to create and manage custom Omniscript components manually for instance-wide customizations. This clientlib can be found at /apps/vloc/clientlibs/ooutCustom.
products:
  - Omnistudio
release: "264"
---
# Creating Custom JavaScript and CSS for Adobe Experience Manager (Managed Package)

For the managed package runtime, in Adobe Experience Manager, client-side code such as stylesheets and JavaScript are handled by a system of Client Libraries. To simplify customization, we have included a clientlib that is loaded by the Omniscript components. This removes the need for customers to create and manage custom Omniscript components manually for instance-wide customizations. This clientlib can be found at **/apps/vloc/clientlibs/ooutCustom**.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

This document explains adding JavaScript and CSS customizations to the Omniscript Component.

1. Navigate to `/apps/vloc/clientlibs/ooutCustomCustom`. The readme.txt folder contains a detailed description of the folder and its function.
2. If you haven't already, create a folder for CSS and JS styles under the main clientLib folder. The files stored here will override the base Omniscript code and can be used to change standard behaviors and styles.
3. When adding files to the clientlib, do not include the substrings 'readme' or 'sample' in the filenames as the package is configured to manage files with such names, and may overwrite or remove such files.
4. To load these files it is necessary to create index files for the clientlib to reference. AEM is set up to use the file names 'css.txt' and 'js.txt' specifically and may not recognize index files by other names.The #base variable points to the base directory that the clientlib will load the CSS or JS from, relative to the clientlib folder. To include new files, list their paths relative to #base in the order you would like them to load.
    
    - For CSS, create a file under the main directory titled `css.txt` with the following code:
        
        #base=css
        
        yourfilename.css
    - For JavaScript, create a file under the main directory titled `js.txt` with the following code:
        
        #base=js
        
        yourfilename.js