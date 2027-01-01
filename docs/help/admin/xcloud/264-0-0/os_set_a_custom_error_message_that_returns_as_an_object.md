---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2794ff9a03ef58fb765eec13876ae26ed1c8c8fec328993fe575315da184909
title: Set a Custom Error Message That Returns as an Object (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_set_a_custom_error_message_that_returns_as_an_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_set_a_custom_error_message_that_returns_as_an_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d1e2a7d38357d539a55b10dd4540dac41bc518a32286215fdb0da488ee31ef2
description: For the managed package runtime, set a Custom Error Message for an error that returns as an object. A Custom Error Message returns based on a defined path and value. Set custom error messages for File elements, Image elements, all Action elements, Omniscript Script Configuration, and Setup.
products:
  - Omnistudio
release: "264"
---
# Set a Custom Error Message That Returns as an Object (Managed Package)

For the managed package runtime, set a Custom Error Message for an error that returns as an object. A Custom Error Message returns based on a defined path and value. Set custom error messages for File elements, Image elements, all Action elements, Omniscript Script Configuration, and Setup.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

Before configuring **Error Messages**, preview the errors to determine their format.

1. Run the Omniscript to encounter the error.
2. Determine the path to the error. For example, the path for errorCode in the following error `[{"errorCode":"NOT_FOUND","message":"The requested resource does not exist"}]` is **0** | **:** | **errorCode** .
3. Copy the error message text that follows the path. For example, the error message text for errorCode in the following error: `[{"errorCode":"NOT_FOUND","message":"The requested resource does not exist"}]` is **NOT\_FOUND** .
4. Open the **Error Messages** property in the **Action Element** that is rendering the error.
5. In the **Path** field, enter the path determined by Step 2.
6. In the **Value** field, paste the original error.
7. In the **Message** field, enter your custom message.
8. Test to ensure the message is being replaced.