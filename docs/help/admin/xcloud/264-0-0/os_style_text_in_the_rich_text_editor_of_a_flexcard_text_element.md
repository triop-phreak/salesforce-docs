---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e633deec26d26039af40055847fe7f5fc28efbd82ec5be0ca694b663662c83e1
title: Style Text in the Rich Text Editor of a Flexcard Text Element (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_style_text_in_the_rich_text_editor_of_a_flexcard_text_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_style_text_in_the_rich_text_editor_of_a_flexcard_text_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7a6c6fce887da48cc1dc97ddd8f23fd6141ad55f2a33083600ca725157aaba9
description: For the managed package runtime, style plain text and merge fields inside the Flexcard Text element's rich text editor. Enter a merge field, such as data fields, or context variables, such as session variables.
products:
  - Omnistudio
release: "264"
---
# Style Text in the Rich Text Editor of a Flexcard Text Element (Managed Package)

For the managed package runtime, style plain text and merge fields inside the Flexcard Text element's rich text editor. Enter a merge field, such as data fields, or context variables, such as session variables.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For available context variables and their corresponding merge fields, see [Flexcards Context Variables (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_context_variables.htm&release=264.0.0&type=5 "For the managed package runtime, global and local context variables are available to a Flexcard to provide context to data sources, actions, and other components. All variables are case sensitive.").

The Text element's rich text editor adds an HTML `div` for each text section to build the layout of the element. Add SDLS and NDS classes and other formatting options to each `div` to style your text.

Before You Begin

- Add a Text element to your Flexcard from the Build panel in the Flexcard Designer. See [Add a Text Element to a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_text_element_to_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, combine plain text and merge fields inside a rich text editor with the Text element in the Flexcard Designer. Enter a merge field, such as data fields, or context variables, such as session variables.")

1. To add NDS or SLDS classes to change the text style:
    
    1. Click into a div in the rich text editor.
    2. To adjust the size or style of the text, click the **Paragraph** dropdown, and select one or more classes from **Headers** or **Body** section.
    3. To change the color of the text, click the **Paragraph** dropdown, and select a class from the **Color** section.
    4. To remove a class, select the class again.
    
    For SLDS class descriptions, see [SLDS Text documentation](https://lightningdesignsystem.com/utilities/text/).
2. To manually update the text size, weight, style, font, and color, select the text, then select from one of the rich text editor's formatting options.
    
    For example, to make the text bold, select text, and click the **B** icon.
3. To create a list, adjust alignment, or set indentation, click into a div, and select from the list, alignment, or indentation formatting options.
    
    For example, to add indentation, select the text, and select the **Increase Indentation** icon.
4. To clear formatting, select the text, and click the **Clear formatting** icon.