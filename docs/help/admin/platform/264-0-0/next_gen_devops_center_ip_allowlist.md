---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af7eaa2ec85a574d6b6c005fe8bbd301d77556a730b386cdd21100d0367370a9
title: Update IP Allowlist for Lifecycle Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/next_gen_devops_center_ip_allowlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_ip_allowlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae31b6eab66268fa5a8dc05709a74d2ccef51acc505c6053dc56206977b17b51
description: If your source control has IP restrictions, add the required Lifecycle Center IP addresses. Apply these to both the Lifecycle Center Hub org and the target org used by DX Inspector.
products:
  - Salesforce Platform
release: "264"
---
# Update IP Allowlist for Lifecycle Center

If your source control has IP restrictions, add the required Lifecycle Center IP addresses. Apply these to both the Lifecycle Center Hub org and the target org used by DX Inspector.

For DevOps Center (Managed Package), see [Update IP Allowlist for DevOps Center App](https://help.salesforce.com/s/articleView?id=platform.devops_center_ip_allow_list_app.htm&type=5&language=en_US).

1. If your source control has IP restrictions enabled, add these Lifecycle Center IP ranges for commits and promotions.
    
    ```
    155.226.144.0/22
    3.224.68.17
    3.232.231.116
    52.7.152.248
    ```
2. If your Salesforce org uses profile-level restrictions, add these same IP ranges to the Login IP Ranges for each user profile.
    
    Salesforce enforces these settings independently from network allowlists. If you fail to update them, it can result in blocked logins.
3. Save all entries.
    
    For the full Salesforce IP range reference, see [Allow the Required Domains](https://help.salesforce.com/s/articleView?id=xcloud.setup_domains.htm&type=5&language=en_US).