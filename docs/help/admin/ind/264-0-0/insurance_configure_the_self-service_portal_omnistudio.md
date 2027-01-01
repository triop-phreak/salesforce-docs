---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c545b4ad1b565ecc7edea20db9a7730287f6dcb5d4b97f958a90bacec0a38269
title: Configure the Self-Service Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_the_self-service_portal_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_self-service_portal_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2135ff3d98430f2a997e138fc3903190fbe86c82a13067edf4f38648aab5740a
description: Any member sites that you've created must be updated and also enabled for standard external profiles so that your policyholders and agents can access them.
products:
  - Insurance
release: "264"
---
# Configure the Self-Service Portal

Any member sites that you've created must be updated and also enabled for standard external profiles so that your policyholders and agents can access them.

1. First enables standard external profiles. From Setup, use Quick Find to find **Feature Settings**.
2. Under Feature Settings, navigate to **Digital Experiences** and click **Settings**.
3. Under Role and User Settings, select **Allow using standard external profiles for self-registration, user creation, and login**.
4. After you receive your spin, complete the following steps twice - once for the Digital Broker Self-Service Portal and once for the Digital Policyholder Self-Service Portal.
    
    From Setup, use Quick Find to find **All Communities**.
5. Click **Builder** for one of the communities.
6. In the Experience Builder, click Settings, select the **I understand the changes applied in this update** checkbox, and then click **Update**.
7. On the modal that appears, click **Update**.
8. After the update is done, publish your community. Click **Publish** in the top right corner of the Experience Builder.