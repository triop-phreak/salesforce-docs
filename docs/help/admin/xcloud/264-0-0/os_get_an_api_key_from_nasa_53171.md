---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88da8e4d88a94b333cb5718fbf8e459c67cf4d14ae2b01af98bd66ac2ebf71f9
title: Get an API Key from NASA
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_get_an_api_key_from_nasa_53171.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_get_an_api_key_from_nasa_53171.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: baf420ab2b2f88737bb1a25a701a79b9b2de47ec3dd7cb4047837395270e2ca4
description: You must specify an API key every time you invoke a NASA REST API. You can get this key from NASA.
products:
  - Omnistudio
release: "264"
---
# Get an API Key from NASA

You must specify an API key every time you invoke a NASA REST API. You can get this key from NASA.

1. Go to [https://api.nasa.gov](https://api.nasa.gov).
2. Enter your **First Name**, **Last Name**, and **Email**, then click **Signup**.
3. Copy the response and save it to a text file. The response is similar to this example:
    
    ```
    Your API key for me@example.com is:
    YbbMNWeWX2BqxoPKXEiWWcKMgNlUHhHXgqWG5XBt
    
    You can start using this key to make web service requests. Simply pass your key in the URL when making a web request. Here's an example:
    
    https://api.nasa.gov/planetary/apod?api_key=YbbMNWeWX2BqxoPKXEiWWcKMgNlUHhHXgqWG5XBt
    
    For additional support, please contact us. When contacting us, please tell us what API you're accessing and provide the following account details so we can quickly find you:
    
    Account Email: me@example.com
    Account ID: b4345628-22cd-4a1d-b610-3d9ec5ba95fd
    ```
    
    You need your API key to run the Integration Procedure.
4. (Optional) To see the types of data you can retrieve from NASA, click **Browse APIs**.

What’s next: [Create the Integration Procedure with the HTTP Action](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_integration_procedure_with_the_http_action_53207.htm&release=264.0.0&type=5 "After you configure NASA as a Remote Site and get a NASA API key, you can create and run the example Integration Procedure, which retrieves the astronomy picture of the day.").