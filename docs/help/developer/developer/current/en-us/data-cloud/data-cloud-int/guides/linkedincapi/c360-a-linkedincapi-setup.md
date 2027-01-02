---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00d21474543154f1f693e5635e0e0721a076cbb24940b1d5de33f91f7b461da4
title: Set Up a CAPI Connection to LinkedIn Campaign Manager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/linkedincapi/c360-a-linkedincapi-setup.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-linkedincapi-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68ce842122a12f47f50e9269da9e6ee55750bd5f1c9424a441b89e1cba54a5fc
products:
  - Data 360
---
# Set Up a CAPI Connection to LinkedIn Campaign Manager

Create activation targets and send near real-time conversion events from Data 360 to LinkedIn Campaign Manager.

**note:** This process is a multi-step solution that can require different roles and permission sets to complete in Data 360 and LinkedIn Campaign Manager.

1. [Create an ad account on LinkedIn Campaign Manager.](https://www.linkedin.com/help/linkedin/answer/a426102/create-an-ad-account-in-campaign-manager-as-a-new-advertiser)

2. In Data 360, [Set up an external activation platform](https://help.salesforce.com/s/articleView?id=data.c360_a_connect_external_activation_platform.htm&type=5) - Configure platform parameters, authentication details, and required mappings.

3. [Create an external platform activation target in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activation_target.htm&type=5) - Define an activation target by specifying the destination system, data mapping, and scheduling details.

   From the LinkedIn Authentication widget, authenticate and confirm permissions. When prompted, accept Terms and Conditions.

4. Click **Enable**.

## Next Step

- [Activate a Conversion Events DMO](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-linkedincapi-activation.md)
