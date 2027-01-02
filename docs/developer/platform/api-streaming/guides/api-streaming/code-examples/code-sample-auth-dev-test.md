---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5534320d331bf5f0a79697eb90ec472e5dc39475d3a2753b66b202588e9bff59
title: Set Up Authentication for Developer Testing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/code-examples/code-sample-auth-dev-test.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-auth-dev-test.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7673552a0e6afe13543b002c46f772c0837201c6b91a7dad66cab402b38843f
products:
  - Salesforce Platform
---

# Set Up Authentication for Developer Testing

To set up authorization for developer testing:

**important:** This authorization method is simple to use and recommended for testing your code quickly. However, we recommend that you use OAuth 2.0 in a production environment for more robust security. The OAuth authentication method with a connected app provides restricted access and other benefits.

1.  Log in using the SOAP API `login()` and get the session ID.

2.  Set up the HTTP authorization header using this session ID:

    ```nolang
    Authorization: Bearer sessionId
    
    ```

    The CometD endpoint requires a session ID on all requests, plus any additional cookies set by the Salesforce server.

    For more information, see [Step 4: Use the Connector with Username and Password Login](https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-java-add-source.md).


