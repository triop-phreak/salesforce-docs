---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5b8fbbbc6bfddb864c1439440b6d7323fd7e04c85ede59f45ed334982e35100
title: Set a Private Variable at Runtime in a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_set_a_private_variable_at_runtime_in_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_set_a_private_variable_at_runtime_in_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 418bed3a768150ae04ec1b86dbaeb4e384d52c2c9606e3c15a3e039a6b0406c8
description: For the managed package runtime, set a private variable in a Flexcard to define and evaluate its value only at runtime, when the Flexcard is accessed in Preview or on a record page. Use the Set Values action to set the value of the Flex.varname private variable. You can then create a condition to display or hide content depending on the variable's value.
products:
  - Omnistudio
release: "264"
---
# Set a Private Variable at Runtime in a Flexcard (Managed Package)

For the managed package runtime, set a private variable in a Flexcard to define and evaluate its value only at runtime, when the Flexcard is accessed in Preview or on a record page. Use the Set Values action to set the value of the `Flex.varname` private variable. You can then create a condition to display or hide content depending on the variable's value.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Use any alphanumeric name for the `Flex.varname` variable after the period (.), such as Flex.showinfo or Flex.show2me. However, **Flex.index** is a protected variable. **Flex.index** gets the index of the card. For example, you can set a condition on an element where the element displays for the first 3 records only. If your condition is **Flex.index** < 3, the element displays on card\[0\], card\[1\], and card\[2\] only.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

When record data is changed, private variables remain the same.

The steps on this page walk you through configuring your Flexcard with a `Flex.varname` private variable given the following scenario:

You have a Flexcard that lists contacts for an Account. The Flexcard has 3 Field elements that display name, Id, and age. Additional contact information is in a Block element. You want to enable your user to show and hide the extra info in the Block element.

![FlexCards Flex Private Variable Design](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcards_flex_private_variable_design.png)

1. First, configure a clickable element to show the Block element with extra case info:
    
    1. Add an icon element somewhere before the Block element. Select a Salesforce SVG icon type such as utility:chevrondown.
    2. Click **Add Action** from the Properties panel.
    3. Select **Card** from **Action Type** and **Set Values** from **Type**.
    4. Click **\+ Add New** in the **Set Values**
    5. In **Key**, enter the `Flex.varname` variable, where `varname` is any alphanumeric name you select, such as Flex.showinfo.
    6. In **Value**, set the variable's value to true.
    7. Click **Save**.
2. Next, configure another clickable element to hide the Block element with the extra case info:
    
    1. Add an Icon element inside the Block element, and repeat Steps 1a through 1d, with the following exceptions:
        
        - In Step 1a, select a different icon such as utility:close.
        - In Step 1d, set **Value** to false.
3. To hide the Block element by default, add a condition that checks the value of Flex.showinfo. Perform the following tasks:
    
    1. Select the Block element, and in the **Conditions** section of the Properties panel, click **\+ Add New**.
    2. Click **\+ Add Condition**.
    3. In **Data Field**, enter the private variable, such as Flex.showinfo.
    4. Select \= from the **Operator** dropdown.
    5. In **Value**, enter true.
4. Click **Preview** to see your Flexcard in action.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcards_flex_private_variable_preview_hide.png)
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcards_flex_private_variable_preview_show.png)