---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5b1c7744ce956a11126c64647cb7c1b39aafc0a4e4ea49216d695742e55804a
title: Provide the RPC ID When Contacting Support to Troubleshoot an Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/event-bus/pub-sub-api/guides/rpc-id-field.md
canonical_url: https://developer.salesforce.com/docs/platform/pub-sub-api/guide/rpc-id-field.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6c44af2c4c98509c62e5dbba635dd0549dc4ef298c88bc3475e5601cd115ffd
products:
  - Salesforce Platform
---
# Provide the RPC ID When Contacting Support to Troubleshoot an Error

The response of each RPC call contains the `rpc-id` field, which identifies the method execution in Salesforce. Salesforce Customer Support uses the `rpc-id` value to aid in troubleshooting issues with an RPC call. If a call fails, the returned exception includes the `rpc-id` field. For more information, see [Handle Errors](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/handling-errors.md).

Even if a call is successful and returns a successful response, there can be issues, for example, slow performance in event publishing or delivery. If you determine that the issue doesn’t originate from your code and you contact Salesforce Customer Support for help, provide the `rpc-id` value from the response.

**See Also**

- [Handle Errors](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/handling-errors.md)
- [Generate a Client Trace ID to Troubleshoot Non-Pub/Sub API Errors](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/client-trace-id.md)
