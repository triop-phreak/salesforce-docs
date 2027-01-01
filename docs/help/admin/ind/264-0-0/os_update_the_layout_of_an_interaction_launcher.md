---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c378d5b95f2a44a7deb500601caf252b744c893a5123bae5f31fdfa7de51a4bd
title: Update the Layout of an Interaction Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_update_the_layout_of_an_interaction_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_update_the_layout_of_an_interaction_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a60329f21d435cee2de3a8acf86d1c9c8638c5ebfe33ea008479ee5b450d389f
description: The Interaction Launcher is a utility component in the Vlocity Interaction Launcher Console app. Change the look of the Interaction Launcher component by configuring its settings.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Update the Layout of an Interaction Launcher

The Interaction Launcher is a utility component in the Vlocity Interaction Launcher Console app. Change the look of the Interaction Launcher component by configuring its settings.

![Interaction ­console ­launcher ­settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/interaction_console_launcher_settings.png)

1. In your org, go to Setup > App Manager > Vlocity Interaction Console > down arrow > Edit to open the console app.
    
    ![Interaction ­console app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/interaction_console_app.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)
    
    Note
    
    If you do not see the Vlocity Interaction Console in the App Manager, see [Set Up the Vlocity Interaction Console](https://help.salesforce.com/s/articleView?id=ind.os_set_up_the_vlocity_interaction_console.htm&release=264.0.0&type=5 "With the Interaction Console, display a 360-degree view of a customer, including the authorized transactions that a verified customer is allowed to complete. Create customer interactions from the Interaction Console with the Vlocity Interaction Launcher.").
2. Select **Utility Items** | **Vlocity Interaction Launcher**.
3. Under **Utility Properties**, update these properties:
    
    - **Label**: To change the visible name of the Vlocity Interaction Launcher, enter a new label.
    - **Icon**: To update the icon that appears next to the label, click **X** next to the name of the current icon, click **Choose Icon** and select an icon from the list.
    - **Panel Width**: To change the width of the Interaction Launcher component, enter a number from 1 through 1920. The default width is 320px.
    - **Panel Height**: To change the default height of the Interaction Launcher component, enter a number from 1 through 2560. The default height is 480px.
    - **Start Automatically**: If the component needs time to initialize, to start loading the data when the app first opens, select this checkbox. Otherwise, the component loads when it first opens.
4. To configure options for a class-based or object-based Interaction Launcher, under **Component Properties**, update these properties:
    
    - **Tab Based Style**: To display search widgets as tabs select this checkbox. By default, widgets stack on top of each other.
        
        ![Interaction ­launcher stacked](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/stacked__interaction__launcher2.png)
        
        ![Interaction ­launcher tabs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/tabbed_interaction_launcher.png)
    - **Enable Scratchpad**: To enable or disable the ability to take notes in the **Verify Caller** window, select this checkbox.
        
        ![Interaction ­launcher scratchpad](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/interaction_launcher_scratchpad.png)
5. To configure options for an OmniScript-based Interaction Launcher, under **Component Properties**, update these properties:
    
    - **Select Layout**: Select a **lightning** or **newport** theme.
    - **Max Height(px)**: Restrict the height and make the component scrollable when the content overflows.
    - **Scroll Offset**: Update the position the OmniScript is scrolled up to when the user clicks the Next and Previous buttons. Especially relevant when accounting for the page header.
    - **Custom Visualforce Page**: Override the default Visualforce page that renders the layout.
    - **Disable Load In Page**: Enable if you hit issues with the Salesforce view state size limit.