---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e52b52340da4b612b11629ff6f48c518d8a7d34d25ed9e48fe7022fed1de9c80
title: Update IP Allowlist for DevOps Center App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_ip_allow_list_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_ip_allow_list_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be51024be4ff37242d0cb7660d86094a3fa3237e4d856e0ef3c30ac912b4b376
description: If your security settings require it, add the necessary domains for all environments that have allowlisting enabled.
products:
  - Salesforce Platform
release: "264"
---
# Update IP Allowlist for DevOps Center App

If your security settings require it, add the necessary domains for all environments that have allowlisting enabled.

This topic is only for DevOps Center (Managed Package). For information about IP whitelist in Lifecycle Center, see [Source Control Setup](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_ip_allowlist.htm&language=en_US).

1. Add either these domains or IP addresses to your allowlist for the DevOps Center app:
    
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
    ```
2. Add these Salesforce domains.
    
    See Salesforce Help: [Allow the Required Domains](https://help.salesforce.com/s/articleView?id=xcloud.setup_domains.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Core Services Article_: IP Addresses and Domains to Allow](https://help.salesforce.com/s/articleView?id=000384438&type=1&language=en_US)
- [Plan Your Pipeline](https://help.salesforce.com/s/articleView?id=platform.devops_center_pipeline_plan.htm&release=264.0.0&type=5 "A pipeline defines the sequence of stages that work items progress as they go through the release lifecycle from development through to production (or some other final release stage).")