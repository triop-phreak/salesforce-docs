---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e2550a3ed200d0107095a7a1e6a7227e5cc23b2520a50d5e18f2c999b79dc37
title: Set Up a Connection to Google DV360
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/googledv360adaudiences/c360-a-googledv360adaudiences-setup.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-googledv360adaudiences-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58d6251ed6aa5cb634bfc2007055fd63fb5eac3f8983fc97b2a73dfe1916cecf
products:
  - Data 360
---
# Set Up a Connection to Google DV360

Create activation targets and activate your Data 360 segments to Google DV360.

**note:** This process is a multi-step solution that can require different roles and permission sets to complete in Data 360 and Google DV360.

1. [Create an advertising account on Google DV360.](https://support.google.com/displayvideo/answer/3424070?hl=en)

2. [Set up an external activation platform](https://help.salesforce.com/s/articleView?id=data.c360_a_connect_external_activation_platform.htm&type=5) - Configure platform parameters, authentication details, and required mappings.

3. [Create an external platform activation target in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activation_target.htm&type=5) - Define an activation target by specifying the destination system, data mapping, and scheduling details.

4. When redirected to the Google DV360 platform, select the account where you want to activate user segments.
   The authentication method used is OAuth 2.0. The user must enter the account’s Advertiser ID and the Partner ID.

   **note:** To activate at the partner level, leave the Advertiser field blank.

5. Click **Enable**.

## What's Next
After the connection is active, you can [create your user segments](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&type=5) in Data 360 and [activate them](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activations.htm&type=5) to Google DV360.
