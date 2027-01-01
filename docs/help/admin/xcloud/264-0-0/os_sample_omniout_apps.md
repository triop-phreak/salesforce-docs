---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9cc862709b4d0fd2ff690cb743fb56dc5292b1ade93c993eade726cced07333
title: Sample OmniOut App (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_sample_omniout_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_sample_omniout_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3374b4f3d044af7d251472837a8e69d27970420d05158b78cf583f23f1c2a3db
description: For the managed package runtime, download, configure, and run a sample app to view an OmniOut app connection example. After running the sample app, modify it to host your LWC Omniscripts and Flexcards.
products:
  - Omnistudio
release: "264"
---
# Sample OmniOut App (Managed Package)

For the managed package runtime, download, configure, and run a sample app to view an OmniOut app connection example. After running the sample app, modify it to host your LWC Omniscripts and Flexcards.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

- Establish a Salesforce connection. See [Create a Connected App for OmniOut (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_connected_app_for_omniout.htm&language=en_US&type=5).
- Add **http://localhost:3000** to the Salesforce CORS allowlist. See [Perform Cross-Origin Requests](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend_code_cors.htm).

1. To download and run the connection example, select the OmniOut LWC Sample App.
2. From Setup, find and select **Static Resources**.
3. Find the **vlocityomnioutlwcsample** sample file.
4. Click **View File** to download the sample app.
5. Uncompress the downloaded file and open it in Visual Studio Code or an editor of your choice.
6. Locate the README.MD file, click it, and follow the README's instructions.

What’s next: [Create a Connection Object in OmniOut (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_connection_object_in_omniout.htm&release=264.0.0&type=5 "For the managed package runtime, send and receive data to and from Salesforce by creating a connection object. A connection object must be present for every type of connection, including when a proxy is present. The connection object exposes the instance URL, namespace, and request function."). If your OmniOut project has Flexcards only, see [Create a Connection Object in OmniOut for Flexcards (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_connection_object_in_omniout_for_flexcards.htm&release=264.0.0&type=5 "For the managed package runtime, send and receive data to and from Salesforce by creating a connection object. A connection object must be present for every type of connection, including when a proxy is present. The connection object exposes the instance URL, namespace, and request function.").