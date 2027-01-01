---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8d2a298b8608b05c8427ef9c2ac53e68369f058ecb907eeb6578116141910e1
title: Set the Default Error Message on an Omniscript Element (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_set_the_default_error_message_on_an_omniscript_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_set_the_default_error_message_on_an_omniscript_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53b4b5c8a91a649f7f8450b1e5954cd51418e2482cdb65141a2d0c90dbde0d03
description: For the managed package runtime, replace a Default Error Message with a user-friendly error message when a remote apex call error occurs in your Omniscript. A default message returns when no custom error messages are matched or defined. Update the default error messages for Image, Action, and File elements.
products:
  - Omnistudio
release: "264"
---
# Set the Default Error Message on an Omniscript Element (Managed Package)

For the managed package runtime, replace a Default Error Message with a user-friendly error message when a remote apex call error occurs in your Omniscript. A default message returns when no custom error messages are matched or defined. Update the default error messages for Image, Action, and File elements.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

Before configuring **Error Messages**, preview the errors to determine their format.

1. Open the **Error Messages** property in the element that renders the error.
2. In the **Default Error Message** field, enter your custom message.
3. Preview the error to ensure the message renders.