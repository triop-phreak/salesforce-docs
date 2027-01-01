---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1d37f232c34ef5273c2bfec80bb81604ae21a83d79c5050c9b4367795da916c
title: Omniscripts Password Element (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscripts_password_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_password_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28a792c7756e8c0ddfea17c8436acd057e03c2b4653a7859ea3d3549eeec0b4b
description: For the managed package runtime, enable users to enter a password by adding the Password element to your Omniscript. Set the minimum and maximum lengths of the password.
products:
  - Omnistudio
release: "264"
---
# Omniscripts Password Element (Managed Package)

For the managed package runtime, enable users to enter a password by adding the Password element to your Omniscript. Set the minimum and maximum lengths of the password.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Drag a **Password** element from the Build panel onto the canvas.
2. In the Properties panel, give the element a name in the **Name** field.
3. In **Field Label**, enter a label visible to the user.
4. In **Minimum Password Length**, enter the minimum number of characters the user must enter for a valid password.
5. In **Maximum Password Length**, set the maximum number of characters the user can enter for a valid password.
6. (Optional) For **Validation Options** and other additional properties, see [Common Omniscript Element Properties Definitions (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_common_omniscript_element_properties_definitions.htm&release=264.0.0&type=5 "For the managed package runtime, each element also includes an extensible Property set that's specific to the type of element. Use the Properties pane on the Designer to edit these properties. Some common element properties aren’t available in certain elements.").

- **[Password Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_password_properties.htm&release=264.0.0&type=5)**  
    For the managed package runtime, password properties are configurable from the Properties panel when you select a Password element. With the Password element, enable users to enter a password in your Omniscript.