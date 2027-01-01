---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6472b950b9cebdfdfc3a870ae052e87afdad57823c1109ec728c3d7fd924616c
title: Update Components Deployed on Lightning Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_update_comps_deploy_lightning_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_update_comps_deploy_lightning_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75c622d8ca3d7d522f4d3abf626484daf6731d07d26158abd6dc74b03dea688f
description: To ensure that your components deployed on Lightning pages work as expected after you migrate from Omnistudio for Managed Packages to Omnistudio, check your Lightning page for all Omniscripts and Flexcards using the Vlocity LWC Wrapper or any custom Lightning web components (LWC), and replace those with the standard components.
products:
  - Omnistudio
release: "264"
---
# Update Components Deployed on Lightning Pages

To ensure that your components deployed on Lightning pages work as expected after you migrate from Omnistudio for Managed Packages to Omnistudio, check your Lightning page for all Omniscripts and Flexcards using the Vlocity LWC Wrapper or any custom Lightning web components (LWC), and replace those with the standard components.

1. From Setup, search and find **Lightning App Builder**.
2. Click **Edit** for an existing Lightning app.
3. Update your Omniscripts:
    1. Search for `Vlocity LWC OmniScript Wrapper`, and select it.
    2. Note down the type, subtype, and language of your Omniscript embedded using the `Vlocity LWC OmniScript Wrapper` from the right pane.
    3. From the **Components** tab, under **Standard**, drag **Omniscript** to the canvas and set the type, subtype, and theme to match the deleted custom LWC component.
    4. Delete all Omniscripts embedded using the `Vlocity LWC OmniScript Wrapper`.
    5. Save your changes, and activate your page.
    6. Follow the same steps for all your Lightning App pages.
4. Update your Flexcards:
    1. Search for `Vlocity LWC OmniScript Wrapper`, and select it.
    2. Note down the name of your Flexcard embedded using the `Vlocity LWC OmniScript Wrapper` from the right pane.
    3. From the **Components** tab, under **Standard**, drag **Flexcard** to the canvas and set the name to match the deleted custom LWC component.
    4. Delete all Flexcards embedded using the `Vlocity LWC OmniScript Wrapper`.
    5. Save your changes, and activate your page.
    6. Follow the same steps for all your Lightning App pages.