---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 594482cd5179d42b3488e509e2f4288f505a7f419dec5b33f006d3f83b4fa5e8
title: Set a Custom Error Message That Returns as a String (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_set_a_custom_error_message_that_returns_as_a_string.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_set_a_custom_error_message_that_returns_as_a_string.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1220fde9a24e4dcc9ec2059dd42748ab624c8ca07a16eaa1ef7bd026a48f140b
description: For the managed package runtime, set a Custom Error Message for an error that returns as a string. A Custom Error Message returns based on a defined path and value. Set custom error messages for File elements, Image elements, all Action elements, Omniscript Script Configuration, and Setup.
products:
  - Omnistudio
release: "264"
---
# Set a Custom Error Message That Returns as a String (Managed Package)

For the managed package runtime, set a Custom Error Message for an error that returns as a string. A Custom Error Message returns based on a defined path and value. Set custom error messages for File elements, Image elements, all Action elements, Omniscript Script Configuration, and Setup.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

Before configuring **Error Messages**, preview the errors to determine their format.

1. Run the Omniscript to encounter the error.
2. Copy the text following the colon after the word Error.
3. Open the **Error Messages** property in the Action Element that’s rendering the error.
4. In the **Path** field, enter the path to the original error using a merge field syntax.
    
    For example, to reference the error message in this JSON string:
    
    ```json
    {
       "errorMessage" : "An Error has occured in an apex class",
       "error" : "OK"
    }
    ```
    
    Enter errorMessage in the Path field.
    
    If the JSON string is more complex such as:
    
    ```json
    {
      "errors" : [ { "errorMessage" : "An error has occured. " }]
    }
    ```
    
    Enter errors|0:errorMessage in the Path field.
5. In the **Value** field, paste the original error.
6. In the **Message** field, enter your custom message.
7. Test to ensure the message is being replaced.