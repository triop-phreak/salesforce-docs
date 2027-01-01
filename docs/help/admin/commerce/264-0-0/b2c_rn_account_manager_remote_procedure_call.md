---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70447edc746474d7ed7af3c7e0c4ea77151ae31cd3228d3dc9909f39ef88e02f
title: Tenant specific Rate Limiting for Account Manager Remote Procedure Call (RPC) Traffic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_account_manager_remote_procedure_call.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_account_manager_remote_procedure_call.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23dd6058471fce8fc0d2ea1ff0028c05da76b61c7237f8eb733d706680c0f89c
description: Commerce Cloud Account Manager now enforces a new tenant specific rate limit for RPC traffic. OCAPI Shop and Data API calls generate RPC traffic on a POD. The New rate limit is enforced on a per minute basis. This provides all B2C Commerce users on the same POD an equal share for RPC traffic.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Tenant specific Rate Limiting for Account Manager Remote Procedure Call (RPC) Traffic

Commerce Cloud Account Manager now enforces a new tenant specific rate limit for RPC traffic. OCAPI Shop and Data API calls generate RPC traffic on a POD. The New rate limit is enforced on a per minute basis. This provides all B2C Commerce users on the same POD an equal share for RPC traffic.