---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ff9c2d9be8cd29419c2e598ea9e56c78a82cca82bf11373374fd04b45548b59
title: Check System Overview Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_check_system_overview_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_check_system_overview_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f4016fb1ccd07b6fd7010b25e78ac61a2ca20e0aff7cba6cd91952bd4e84e7b
description: Before using the Vlocity Installation Assistant to guide you through all the installation steps, you must verify the resources in the System Overview.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Check System Overview Settings

Before using the Vlocity Installation Assistant to guide you through all the installation steps, you must verify the resources in the System Overview.

1. Log in to Salesforce.
2. Click Setup.
3. Enter System Overview in the **Quick Find** field and click System Overview from the search results. The System Overview page appears.
4. Make sure that the following minimum number of resources are available in the System Overview page listed in Environments:
    
    - One (1) Custom App in the User Interface section.
    - Five (5) Custom Tabs in the User Interface section.
    - Two (2) Custom Objects in the Schema section.
    
    ![System Overview page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/system_overview.png)
    
    For more information, place your cursor over the information icon for each section on the page.
    
    If you receive an error message when using the Vlocity Installation Assistant because any of these limits are not met, file a ticket with Salesforce to adjust the limit for that particular resource.