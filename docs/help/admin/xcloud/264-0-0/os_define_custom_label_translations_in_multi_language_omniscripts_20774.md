---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2b51eb81b51c71fcdf1bb0b7053045e82af072fe0d7c7a1f2e9b5413b98ec8e
title: Define Custom Label Translations in Multi-Language Omniscripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_define_custom_label_translations_in_multi_language_omniscripts_20774.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_define_custom_label_translations_in_multi_language_omniscripts_20774.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d879a8f1ae74b28104ca91859ec085dbf045e94416f2ffadcaf9feaa427f34e
description: Define translations in various languages for custom labels in multi-language Omniscripts. Create localized content so that users see the Omniscripts in the language based on their locale. Create custom labels in English first, followed by translations for other languages.
products:
  - Omnistudio
release: "264"
---
# Define Custom Label Translations in Multi-Language Omniscripts

Define translations in various languages for custom labels in multi-language Omniscripts. Create localized content so that users see the Omniscripts in the language based on their locale. Create custom labels in English first, followed by translations for other languages.

To avoid duplications and improve querying, use naming conventions when you create custom labels in a Salesforce org with multiple developers. For example, jSmithCustomTextLabel.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

In addition to Salesforce custom labels, Omnistudio provides default custom labels with translations. Omnistudio doesn't support Salesforce standard labels.

The Set Values and Set Errors actions don’t support custom labels.

1. Create a multi-language Omniscript.
    1. From the App Launcher, find and select **Omniscripts**.
    2. On the Omniscripts tab, click **New**.
    3. Enter a unique name, type, and subtype for your Omniscript.
    4. From the language dropdown list, remove English and select **Multi-Language**.
    5. Save your changes.
2. Create the Omniscript's basic structure by adding elements and their properties.
3. Add or edit translations for custom labels for elements in the Omniscript.
    
    - Click ![Edit icon for multi-language Omniscripts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/pencil_icon.png).
    - If you're using the designer for a managed package, click **Edit Translations**.
    
    The Edit Your Omniscript Translations window opens.
4. Add English translations for the custom labels.
    1. Click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/setupicon.png) and select **English (US)** from the dropdown list.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
        
        Note
        
        To ensure that the custom label is created properly, always create the English translation first.
    2. For each element that you want to translate, enter a custom label name.
    3. In **Custom Label Value in English (US)**, enter the value that you want for the element in the English Omniscript.
        
        Merge field syntax is supported in custom label values.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
        
        Note
        
        Custom labels must have values. If a custom label value doesn't exist, an error message appears when you preview the Omniscript.
    4. Click **Save as English (US)**.
5. Create another translation.
    1. Click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/setupicon.png) and select another language.
    2. Add a translation by entering custom label values for the element properties for which you entered English values.
    3. Save the translations.
6. Add other languages as necessary.
7. Preview the Omniscript and test each language.
    
    Sometimes it takes a few minutes for the custom labels to be created. If the labels don't appear in the preview at first, try again in a few minutes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    Custom labels don’t render in the design mode. You must preview the Omniscript to render the custom labels correctly.
    
    If the Save operation is not completed error appears, or if labels don't appear in preview after a few minutes, add the custom labels in Setup. See [Create and Edit Custom Labels](https://help.salesforce.com/articleView?id=cl_edit.htm&language=en_US).

- **[Access Custom Labels in an Omniscript Custom Lightning Web Component](https://help.salesforce.com/s/articleView?id=xcloud.os_access_custom_labels_in_an_omniscript_custom_lightning_web_component_20854.htm&release=264.0.0&type=5)**  
    Provide custom Lightning web components access to Salesforce custom labels in your Omniscript.
- **[Translate Tooltip Help Text in Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_translate_tooltip_help_text_in_omniscripts_20935.htm&release=264.0.0&type=5)**  
    Display tooltip help text with multiple translations in multi-language Omniscripts. You must use custom labels to add help text in multi-language Omniscripts. If a custom label is not defined for a help text tooltip, an error renders.
- **[Translate Custom Labels for Date and Time Components](https://help.salesforce.com/s/articleView?id=xcloud.os_translate_custom_labels_for_date_and_time_components_20976.htm&release=264.0.0&type=5)**  
    Define custom label translations for date and time pickers using JSON strings and Omniscript custom labels. For example, if a Spanish translation is defined, the date picker displays Spanish translations for the months and days of the week.
- **[Create Multi-Language Select Elements](https://help.salesforce.com/s/articleView?id=xcloud.os_create_multi_language_select_elements_21058.htm&release=264.0.0&type=5)**  
    Populate Select, Multi-select, and Radio elements for a multi-language Omniscript using custom configuration options.
- **[Omniscript Custom Label Reference](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_custom_label_reference_21302.htm&release=264.0.0&type=5)**  
    Review the Omniscript element properties for which you must define custom labels and translations for multi-language Omniscripts. To use a default translation, clear the property.

## Example: Translate an Omniscript by Using Custom Labels

This example illustrates how you can translate Text and Text Block elements by using custom labels. You can follow similar steps to translate other Omniscript elements.

1. Create a multi-language Omniscript.
    1. From the App Launcher, find and select **Omniscripts**.
    2. On the Omniscripts tab, click **New**.
    3. Enter a unique name, type, and subtype for your Omniscript.
    4. From the language dropdown list, remove English and select **Multi-Language**.
    5. Save your changes.
2. Configure the multi-language Omniscript.
    1. From the elements panel, drag a second step in the Omniscript.
    2. In the properties of the second step, remove the `Step2` value from the field label.
    3. Expand both steps.
    4. From the elements panel, drag a **Text** element into the first step.
    5. From the elements panel, drag a **Text Block** element into the second step.
3. In the Edit Your Omniscript Translations window, edit the custom label values in English.
    
    1. In the Text1 element's field label row, in Custom Label Name, enter Name and in Custom Label Value in English (US), enter Name.
    2. In the TextBlock1 element's text key row, in Custom Label Name, enter Greeting and in Custom Label Value in English (US), enter <ph>Hello, </ph><ph>%Step1:Text1%</ph>.
        
        A custom label value for a Text Block can contain HTML markup. To ensure that a merge field value renders correctly, put the merge field between `<ph>` HTML tags. To begin on a new line, use `<br/>`.
    3. Save the English translations.
    
    Two custom labels are created: Name and Greeting.
4. Create a Spanish translation for the Omniscript.
    
    1. In the Text1 element's field label row, enter Nombre for the custom label value in Spanish.
    2. In the TextBlock1 element's text key row, enter <ph>Hola, </ph><ph>%Step1:Text1%</ph> for the custom label value in Spanish.
    3. Save the Spanish translations.
    
    Here's how the first page looks.
    
    ![First page of Spanish Omniscript](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/owc_multi_lang_page1.png)
    
    Here's how the second page looks.
    
    ![Second page of Spanish Omniscript](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/owc_multi_lang_page2.png)