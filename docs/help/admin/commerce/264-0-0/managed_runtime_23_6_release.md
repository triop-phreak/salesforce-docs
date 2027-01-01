---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de04564b29e10acc6c119576ac605febd9e1ce1557b555bf50013655df3b1407
title: Managed Runtime 23.6
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/managed_runtime_23_6_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.managed_runtime_23_6_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e88bd673ca7049735e37ee80236b069470ec16869d5ee0a593f4f00ffe602d97
description: The B2C Commerce Managed Runtime 23.6 release.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Managed Runtime 23.6

The B2C Commerce Managed Runtime 23.6 release.

## Release Highlights

- Set Up CDN Logpush
- Use Node 18 for Projects
- Add Environment Variables to Your Application
- Brotli Compression Enabled

- **[Brotli Compression Enabled](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_brotli_compression.htm&release=264.0.0&type=5)**  
    Brotli compression is now enabled for all environments. Browsers that support Brotli experience smaller download sizes for pages and static assets, resulting in improved performance.
- **[Add Environment Variables to Your Application](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_enviornment_variables.htm&release=264.0.0&type=5)**  
    You can now manage environment variables with the Managed Runtime API. Without making code changes, you can use environment variables to add variables into an application process running in an environment. Environment variables are stored securely, and are ideal for the following use cases:
- **[Use Node 18 for Projects](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_node_18.htm&release=264.0.0&type=5)**  
    Node 18 is now available for projects. You can upgrade projects to PWA Kit 2.7.3 or 3.0. Both versions support Node 18. Node 14 and Node 16 are now deprecated. The End-of-life for Nodes 14 and 16 is September 13, 2023. To avoid any disruptions to deployments, upgrade to Node 18.