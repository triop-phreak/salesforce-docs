---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84ad20954f99f51e83b67e65053391be2e70081f066ec6527e7ffaa1c08335ad
title: Create an Ad Server Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_an_ad_server_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_an_ad_server_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7045452437664c9ce683fe78f82c9a8c88601b301150ad1aaa9e92f15a252634
description: An Ad Server record in Advertising Sales Management includes the names of the ad server and application, network ID, allowed priority types, and named credential. Named credentials are a secure way to manage and authenticate external APIs or services.
products:
  - Media
release: "264"
---
# Create an Ad Server Record

An Ad Server record in Advertising Sales Management includes the names of the ad server and application, network ID, allowed priority types, and named credential. Named credentials are a secure way to manage and authenticate external APIs or services.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the Service Home, navigate to **Ad Servers**. You might need to expand the More drop-down list, depending on how many tabs you have open.
2. Click **New**.
3. Enter information for the following fields, and click **Save**.
    
    - **Ad Server Name**. Specify a unique name for your external Ad Server. For example, Google Ad Manager Server.
    - **Ad Server Application Name**. Specify the application name of your external Ad Server. For example, GAM\_Application.
    - **Ad Server Network Id**. Enter the unique, numeric identifier for your ad server network. This information is available in the Settings page of your ad server.
    - **Allowed Ad Priority Types**. Ad placements are mapped to a numeric priority value; the lower the value, the higher the priority. In this case, Sponsorship is of higher priority than Standard. Choose what priority types are available with this particular ad server.
    - **Named Credential Reference**. Ad Servers require a named credential to be created at the time of setup. Enter the Named Credential for your ad server.

See Also:

- [Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&type=5&language=en_US)