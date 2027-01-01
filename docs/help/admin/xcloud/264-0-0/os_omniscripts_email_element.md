---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 111402fb2396cb849775b32dc315ea722cac82e80e0058d6fef1e5bccec26b0b
title: Omniscripts Email Element (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscripts_email_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_email_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 701caeb5882ff51d3a1c1b3308a9b16788cbf171d92f8759940b7ba92e2ac645
description: For the managed package runtime, enable users to enter an email address by adding the Email element to your Omniscript. Update the default allowable format with Validation Options.
products:
  - Omnistudio
release: "264"
---
# Omniscripts Email Element (Managed Package)

For the managed package runtime, enable users to enter an email address by adding the Email element to your Omniscript. Update the default allowable format with Validation Options.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Drag an **Email** element from the Build panel onto the canvas.
2. In the Properties panel, give the element a name in the **Name** field.
3. In **Field Label**, enter a label visible to the user.
4. (Optional) In the Validation Options section, update data validation options:
    
    - In **Pattern**, enter a pattern to override the default allowable email format. Use simple pattern matching. Regular expressions (regex) accepted. See [Regular Expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions).
    - In **Pattern Error Text**, enter the message displayed if the input does not match the expression in **Pattern**.
5. (Optional) For additional properties, see [Common Omniscript Element Properties Definitions (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_common_omniscript_element_properties_definitions.htm&release=264.0.0&type=5 "For the managed package runtime, each element also includes an extensible Property set that's specific to the type of element. Use the Properties pane on the Designer to edit these properties. Some common element properties aren’t available in certain elements.").

- **[Email Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_email_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Email properties are configurable from the Properties panel when you select an Email element. With the Email element, enable users to enter an email address in your Omniscript.