---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0a29f4b11ebe98c6e4b1394033a319af32d858c273fa2cd8e4d1b9ac23e6ae9
title: Build an LWC Omniscript with Elements in the LWC Omniscript Designer (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_an_lwc_omniscript_with_elements_in_the_lwc_omniscript_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_an_lwc_omniscript_with_elements_in_the_lwc_omniscript_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 805767e98e61be8213d715bd3fe9fe765812c2595f7c030b6323d4d5ecde60e7
description: For the managed package runtime, drag elements and entire Omniscripts from the Build panel onto the canvas to build your scripts in the Omniscript Designer.
products:
  - Omnistudio
release: "264"
---
# Build an LWC Omniscript with Elements in the LWC Omniscript Designer (Managed Package)

For the managed package runtime, drag elements and entire Omniscripts from the Build panel onto the canvas to build your scripts in the Omniscript Designer.

Before you begin:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- Create an Omniscript.
- Set up your Omniscript with optional settings.

Follow the hierarchical structure of Actions and Steps to build your script. Actions outside steps perform actions for the entire script, such as getting, posting, evaluating, and transforming data. Steps typically include Block, Input, and Display elements, but can also include Actions as buttons and Functions specific to the step.

**Script Structure**

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/omniscript_structure_diagram_may_2020_final.png)

1. From Omniscript, click **Build** to open the Build panel.
2. (Optional) Populate data fields in your Omniscript. To populate the script's data fields, click **Actions**, and drag the Omnistudio **Data Mapper Extract Action** onto the canvas.
    
    - Enter a name in the **Name** field.
    - From the **Data Mapper Extract Action** dropdown, select a Data Mapper that retrieves data from one or more related Salesforce objects.
    - (Optional) Configure other Data Mapper Extract Action properties.
    
    To execute more than one server call to fetch data, use an Integration Procedure or an Action Block.
3. (Optional) Enable canceling out of an Omniscript and navigating to a different Salesforce experience, add a Cancel action.
4. To create a page for your form, click **Groups**, and drag **Step** on to the canvas.
    
    To populate your form with data fields and other elements, click the down arrow on the step, and drag elements from the Build panel into the step.
    
    Actions placed inside a step render as buttons.
5. To post changes made to data fields, enter a name in the **Name** field.
6. From the **Data Mapper Post Action** dropdown, select a Data Mapper that posts data back to Salesforce. To execute more than one server call to fetch data, use an Integration Procedure or an Action Block.
7. To end the Omniscript and return the user either to where the script was launched or a custom URL, click **Actions**, and drag a **Navigate Action** onto the canvas.
8. To configure the Navigate Action, click the help icon (?) next to the Navigate Action Properties title in the Properties panel.

What’s next: Configure your elements.