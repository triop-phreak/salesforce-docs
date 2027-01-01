---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6c80db369b8417318f13ff75a089d735ae861ee5c9f5842a69b19db6bc3d2ff
title: Update Components Deployed on Experience Cloud Site or Community Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_update_comps_exp_community_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_update_comps_exp_community_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f61bc9c6aa969c2dd47805081ac6acf703b54dbde8931e95726128835fc1017
description: To ensure that your components deployed on Experience Cloud sites or Community pages work as expected after you migrate from Omnistudio for Managed Packages to Omnistudio, replace all Omniscripts and Flexcards using the Vlocity LWC Wrapper or any custom Lightning web components (LWC) with the standard components.
products:
  - Omnistudio
release: "264"
---
# Update Components Deployed on Experience Cloud Site or Community Pages

To ensure that your components deployed on Experience Cloud sites or Community pages work as expected after you migrate from Omnistudio for Managed Packages to Omnistudio, replace all Omniscripts and Flexcards using the Vlocity LWC Wrapper or any custom Lightning web components (LWC) with the standard components.

1. From Setup, search and find **All Sites**.
2. Click **Builder**, and open your site page in the Experience Builder.
3. Update your Omniscripts:
    1. Search for `Vlocity LWC OmniScript Wrapper`, and select it.
    2. Note down the type, subtype, and language of your Omniscript embedded using the `Vlocity LWC OmniScript Wrapper` from the right pane.
    3. Open the Components pane by clicking the lightning bolt icon.
    4. From the **Process Automation** section, drag **Omniscript** to the canvas and set the type, subtype, and theme to match the deleted custom LWC component.
    5. Delete all Omniscripts embedded using the `Vlocity LWC OmniScript Wrapper`.
    6. Save your changes, and activate your page.
    7. Follow the same steps for all your Experience Cloud sites or Community pages.
4. Update your Flexcards:
    1. Search for `Vlocity LWC OmniScript Wrapper`, and select it.
    2. Note down the name of your Flexcard embedded using the `Vlocity LWC OmniScript Wrapper` from the right pane.
    3. Open the Components pane by clicking the lightning bolt icon.
    4. From the **Process Automation** section, drag **Flexcard** to the canvas and set the name to match the deleted custom LWC component.
    5. Delete all Flexcards embedded using the `Vlocity LWC OmniScript Wrapper`.
    6. Save your changes, and activate your page.
    7. Follow the same steps for all your Experience Cloud sites or Community pages.