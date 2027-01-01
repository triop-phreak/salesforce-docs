---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c9907b8a3165ed47e561140d9efb618e4c4d445f6f73352d277c24f49ef59c3
title: Get an API Key from NASA (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_get_an_api_key_from_nasa.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_get_an_api_key_from_nasa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 267bdb8e2f529b6d632630cf38ca40c7f98b63adcf2e039a0764f1d51fdde5e0
description: For the managed package runtime, you must specify an API key every time you invoke a NASA REST API. You can get this key from NASA.
products:
  - Omnistudio
release: "264"
---
# Get an API Key from NASA (Managed Package)

For the managed package runtime, you must specify an API key every time you invoke a NASA REST API. You can get this key from NASA.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to [https://api.nasa.gov](https://api.nasa.gov).
2. Enter your **First Name**, **Last Name**, and **Email**, then click **Signup**.
3. Copy the the response and save it to a text file. It looks something like this:
    
    ```
    Your API key for me@example.com is:
    YbbMNWeWX2BqxoPKXEiWWcKMgNlUHhHXgqWG5XBt
    
    You can start using this key to make web service requests. Simply pass your key in the URL when making a web request. Here's an example:
    
    https://api.nasa.gov/planetary/apod?api_key=YbbMNWeWX2BqxoPKXEiWWcKMgNlUHhHXgqWG5XBt
    
    For additional support, please contact us. When contacting us, please tell us what API you're accessing and provide the following account details so we can quickly find you:
    
    Account Email: me@example.com
    Account ID: b4345628-22cd-4a1d-b610-3d9ec5ba95fd
    ```
    
    You will need your API key to run the Integration Procedure.
4. (Optional) To see the types of data you can retrieve from NASA, click **Browse APIs**.

What’s next: [Create the Integration Procedure with the HTTP Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_integration_procedure_with_the_http_action.htm&release=264.0.0&type=5 "For the managed package runtime, after you configure NASA as a Remote Site and get a NASA API key, you can create and run the example Integration Procedure, which retrieves the astronomy picture of the day.").