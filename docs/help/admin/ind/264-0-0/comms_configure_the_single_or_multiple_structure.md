---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a0b6ffa08166f49220c62551bdb9013ab5ea7148bd36041f37381a16e4bc6db
title: Configure the Single or Multiple Structure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_the_single_or_multiple_structure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_the_single_or_multiple_structure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87560914389997abf1378ce751982ca8352641f986f4a0a40e283d44faa28e3f
description: "You can configure which Quote or Order structure users can create:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure the Single or Multiple Structure

You can configure which Quote or Order structure users can create:

- multiple — Users can only create a master Quote or Order with multiple child Quotes or Orders. This is the default.
- single — Users can only create a single Quote or Order with line items.
- select — Users can choose which structure to create.

This task does not apply to the Fall '19 and Winter '20 releases.

To configure the Quote or Order structure:

1. From the App Launcher, go to the Vlocity OmniScript Designer page.
2. Find **MultiService/CPQConfiguration** in the list and expand it.
3. Click the active version of the **MultiServiceCPQConfiguration** OmniScript to open it.
4. Click **Deactivate Version** so you can edit the OmniScript.
5. In the Structure panel, click the **SetValues** component.
6. In the Element Value Map, change the value of the `cartStrategy` element to `single`, `multiple`, or `select`.
    
    ![The MultiServiceCPQConfiguration OmniScript is open in the OmniScript Designer, and the first SetValues component is selected. In the Element Value Map, cartStrategy is set to multiple.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/singlemultiple.png)
7. In the Structure panel, click **Script Configuration**.
8. Click **Activate Version**.