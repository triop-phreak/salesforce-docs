---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a84e4aab2288173bd492dac4c941e6160360437e1ac3dc71ace546a8a73c87c2
title: Configure the Self-Service Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_the_self_service_portal_509794.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_self_service_portal_509794.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdb94106edfce13616e16cb082f31504ad6c10a27fe4b901306744cc37caae41
description: Any member sites that you've created must be updated and also enabled for standard external profiles so that your policyholders and agents can access them.
products:
  - Insurance
release: "264"
---
# Configure the Self-Service Portal

Any member sites that you've created must be updated and also enabled for standard external profiles so that your policyholders and agents can access them.

1. First enable standard external profiles. From Setup, use Quick Find to find **Feature Settings**.
2. Under Feature Settings, navigate to **Digital Experiences** and click **Settings**.
3. Under Role and User Settings, select **Allow using standard external profiles for self-registration, user creation, and login**.
4. After you receive your spin, complete the following steps twice - once for the Digital Broker Self-Service Portal and once for the Digital Policyholder Self-Service Portal.
    
    From Setup, use Quick Find to find **All Communities**.
5. Click **Builder** for one of the communities. The Experience Builder launches.
6. In the Experience Builder, click Settings, select the **I understand the changes applied in this update** checkbox, and click **Update**.
7. On the modal that appears, click **Update**.
8. Once the update is done, publish your community. Click **Publish** in the top right corner of the Experience Builder.