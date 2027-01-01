---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 129d262e5d71edd256d9ea6c2e218d7eacd232790318f011ed5c98fc71f68643
title: If the GitHub Organization Has an IP Allowlist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_ip_allow_list_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_ip_allow_list_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdd3784c88368eff338d4115255445854cb010b3d0b29527c084209645d19e64
description: If you have restricted access to the GitHub organization assets by configuring an allowlist, add the domains for the DevOps Center app.
products:
  - Salesforce Platform
release: "264"
---
# If the GitHub Organization Has an IP Allowlist

If you have restricted access to the GitHub organization assets by configuring an allowlist, add the domains for the DevOps Center app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_note.png)

Note This topic is for DevOps Center (Managed Package). If you use Lifecycle Center, see [Update IP Allowlist for Lifecycle Center](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_ip_allowlist.htm&type=5&language=en_US).

1. Add either these domains or IP addresses to your GitHub organization’s allowlist:
    
    ```
    http://devops-center.staging.repo-ops.sfdc.sh
    https://devops-center.staging.repo-ops.sfdc.sh
    http://devops-center.prod.repo-ops.sfdc.sh
    https://devops-center.prod.repo-ops.sfdc.sh
    ```
    
    ```
    44.225.154.211
    100.21.209.24
    52.43.33.118
    44.230.180.227
    155.226.144.0/22
    155.226.137.0/24
    ```
2. Add these Salesforce domains.
    
    See Salesforce Help: [Allow the Required Domains](https://help.salesforce.com/s/articleView?id=xcloud.setup_domains.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Core Services Article_: IP Addresses and Domains to Allow](https://help.salesforce.com/s/articleView?id=000384438&type=1&language=en_US)
- [_GitHub Docs_: Managing allowed IP addresses for your organization](https://docs.github.com/en/enterprise-cloud@latest/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/managing-allowed-ip-addresses-for-your-organization)