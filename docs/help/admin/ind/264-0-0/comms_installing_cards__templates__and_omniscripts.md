---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37485778c1581423a3223294e95bd672f23237c71d08f5383bd8a063749acc99
title: Installing Cards, Templates, and OmniScripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_installing_cards__templates__and_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_installing_cards__templates__and_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cba8ffe7bc3e1ca014d8e63641c8edd6b4e64346ebfce804497d7eeef75ed8dc
description: Salesforce recommends that you install all base cards, templates, and OmniScripts that are in your org. There’s no negative impact on your environment, and if you plan to use these other products in the future, you have access to them automatically.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Installing Cards, Templates, and OmniScripts

Salesforce recommends that you install all base cards, templates, and OmniScripts that are in your org. There’s no negative impact on your environment, and if you plan to use these other products in the future, you have access to them automatically.

Attention

If you customize any of your cards, templates, and OmniScripts, give them new, unique names. Renaming them prevents them from being overwritten when you upgrade to the latest release.

1. From the App Launcher, click **Vlocity Cards**.
2. Click the **Additional Actions** arrow in the top-right and install and activate all cards shown.
    
    The **Select Items to Import** dialog box opens.
3. Ensure that all items are selected. Click **Next**.
4. Review the items to import. Click **Next**.
5. Ignore the **Import Error** for eSignature.
6. When the import is complete, click **Activate Now**.
    
    The **Select Items to Activate** dialog box opens.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)
    
    Important
    
    The latest version of the card, template, or layout is automatically selected while the previous version is still active. If previous versions are still active, a yellow triangle icon appears in the Activation dialog and the new versions aren’t selected. You can scroll down to the bottom of the Activation dialog box to see all the yellow triangle icons. To solve this issue, click **Select All** or check the checkbox for each template version displaying the warning, then click Next. The previous versions are deactivated and the new versions are activated.
    
    If you deactivate any previous active versions of cards and layouts, including customized cards and layouts, clicking **Select All** overwrites your customized versions with the new, default versions. To ensure your custom cards and layouts and not deactivated and overwritten, rename any default cards and layouts you plan to customize first.
7. Ensure that all items are selected. Click **Next** and click **Done**.
8. Refresh your browser cache if necessary.
9. From the App Launcher, click **Vlocity Templates** and repeat this procedure for all Vlocity templates.
10. Perform this step if you’re installing or upgrading to CME Fall '19 or later and if a DataPack contains LWC-enabled OmniScripts and Cards. Go to OmniScripts/Card Designer for each of these OmniScripts and Cards and click **LWC Preview** to deploy the Lightning Web Component. This step is required after upgrading in order to use the latest LWC-enabled OmniScripts. For more information, see [Create an LWC OmniScript](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_lwc_omniscript.htm&type=5&language=en_US).