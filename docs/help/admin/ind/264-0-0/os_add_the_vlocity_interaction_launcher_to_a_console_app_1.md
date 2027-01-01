---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64a547752277c2507ae95948b0869eb2faf2e6bc4904d2c335bb1e3e1522aee5
title: Add the Vlocity Interaction Launcher to a Console App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_add_the_vlocity_interaction_launcher_to_a_console_app_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_add_the_vlocity_interaction_launcher_to_a_console_app_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee73d4cf4d3168acbbab793cffde0e88cc66e18f38802d14af8fe60482b1d43f
description: Add the Vlocity Interaction Launcher utility to a Lightning Console app. Call service agents use the Interaction Launcher to search and verify the role of a caller. The console displays only the data and transactions that the caller has permissions to see.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add the Vlocity Interaction Launcher to a Console App

Add the Vlocity Interaction Launcher utility to a Lightning Console app. Call service agents use the Interaction Launcher to search and verify the role of a caller. The console displays only the data and transactions that the caller has permissions to see.

1. From Setup in Lightning Experience, enter Apps in the **Quick Find** box, then select **App Manager**.
2. Click the dropdown next to the console app that to add Vlocity interaction launcher, and click **Edit**.
3. Under the Utility Items, click **Add Utility Item**.
4. To add a class-based or object-based Interaction Launcher, select **Vlocity Interaction Launcher**.
5. Select the **Vlocity Ins OmniScript Interaction Launcher**.
6. In the Component Properties fields select Interaction Launcher as **Type**.
7. Select the **SubType** of the OmniScript you wish to display, such as AccountSearch.
8. Click into the **Language** field, and select a language.
    
    ![OS Based Interaction Launcher properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/os_based_initeraction_launcher_props.png)
9. (Optional) To update the layout of your Interaction Launcher by configuring options, such as updating the icon or enabling the scratchpad, see [Update the Layout of an Interaction Launcher](https://help.salesforce.com/s/articleView?id=ind.os_update_the_layout_of_an_interaction_launcher.htm&release=264.0.0&type=5 "The Interaction Launcher is a utility component in the Vlocity Interaction Launcher Console app. Change the look of the Interaction Launcher component by configuring its settings.").
10. Click **Save**.
11. Click **Done**.