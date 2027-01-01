---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c68539fb510bbe6ea21187be4c0352d3beb2f2bc3d76c7d22dbb4bfece12993
title: Configure Marketing Cloud Engagement as a Service Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_administration_configure_marketing_cloud_as_service_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_administration_configure_marketing_cloud_as_service_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 304a6d2bf38a74f87ab0ea035bd1a6857be4218474470d4119becc7ea8431c8e
description: After you configure your identity provider and create a key, configure Marketing Cloud Engagement to use the identity provider. Enable this feature in the parent account for all Enterprise and Enterprise 2.0 accounts.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure Marketing Cloud Engagement as a Service Provider

After you configure your identity provider and create a key, configure Marketing Cloud Engagement to use the identity provider. Enable this feature in the parent account for all Enterprise and Enterprise 2.0 accounts.

1. In Setup, select **Security**, and then select **Security Settings**.
2. Click **Edit**.
3. Under Single Sign-On Settings, click **Single Sign-On**.
4. For Signing Algorithm for SAML Messages, select **SHA1** or **SHA256**.
    
    SHA256 requires a tenant-specific endpoint. If you’re using SHA256, migrate from global endpoints to tenant-specific endpoints.
5. Click **Save**.

#### See Also

- [Marketing Cloud - Update Your Single Sign On (SSO) Login URL to Your Tenant’s Endpoint](https://help.salesforce.com/s/articleView?id=000392837&type=1&language=en_US)
- [Updating Marketing Cloud Endpoints to Tenant Specific Endpoints: FAQ](https://help.salesforce.com/s/articleView?id=000392227&type=1&language=en_US)