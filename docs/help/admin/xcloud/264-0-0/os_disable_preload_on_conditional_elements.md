---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07589d6164ccb07e39990df7a345238441ee31d8f53a042f52deb3ba0531ecdb
title: Disable Preload on Conditional Elements (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_disable_preload_on_conditional_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_disable_preload_on_conditional_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b834c116e7d0cdd63b7712eda3a686d934377c260abb9308b5dcd90d0759177d
description: For the managed package runtime, improve performance on Flexcards with conditional elements by removing hidden elements from the Document Object Model (DOM), or the rendered HTML. By default, all elements on a Flexcard are preloaded, which means they’re added to the DOM and then, if the condition is false, are hidden with CSS. The element's HTML is still rendered.
products:
  - Omnistudio
release: "264"
---
# Disable Preload on Conditional Elements (Managed Package)

For the managed package runtime, improve performance on Flexcards with conditional elements by removing hidden elements from the Document Object Model (DOM), or the rendered HTML. By default, all elements on a Flexcard are preloaded, which means they’re added to the DOM and then, if the condition is false, are hidden with CSS. The element's HTML is still rendered.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Preload Conditional Element FlexCard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/preload_conditional_element_flexcard.png)

![Disable Preload Conditional Elements FlexCard Code](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/disable_preload_conditional_elements_flexcard_code.png)

Having many conditional elements preload on a Flexcard can impact performance. For example, preloading numerous elements can prevent the user from being able to perform an action until all the HTML is rendered. You can disable preloading an element by disabling the **Preload Conditional Component** property in the Properties panel when a condition is applied to an element. Disabling the feature hides the element from the DOM when its condition isn’t met. HTML isn’t rendered.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

example

Example: Toggle Case Information

Let's say you have a list of cases that you want to enable customer service reps to show or hide records as needed.

Problem

A typical rep's case load is about 100 cases. Hiding the cases with a conditional statement would mean that all 100+ cases render in the HTML even if they're not visible on the Flexcard. This can impact performance because all that HTML must load before the customer service rep can perform an action.

Solution

Display the case ID, status, and creation date. Wrap all other case information in a Block element and hide it with a condition that displays the block only when ShowInfo is true. ShowInfo is a boolean value that comes from your data source and is set to false by default. Disable the **Preload Conditional Component** property.

![Disable Preload Conditional Elements FlexCard Case Info](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/disable_preload_conditional_elements_flexcard_case_info.png)

Add two action buttons that enable a service rep to toggle the display of the case information. The Show Case Info action button sets the value of ShowInfo to true, and has a condition that displays the button only when ShowInfo is false. The Hide Case Info button sets the value of ShowInfo to false, and has a condition that displays this button only when ShowInfo is true. Disable the **Preload Conditional Component** property for each action element.

![Disable ­Preload ­Conditional ­Elements ­FlexCard ­Show ­Case ­Button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/disable_preload_conditional_elements_flexcard_show_case_button.png)

![Disable Preload Conditional Elements FlexCard Hide Case Button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/disable_preload_conditional_elements_flexcard_hide_case_button.png)

In Preview, for each case you can see the Show Case Info button, and don't see the Case Info block. When you inspect the code in your browser, the HTML for the Case Info block and the Hide Case Info button aren't rendered.