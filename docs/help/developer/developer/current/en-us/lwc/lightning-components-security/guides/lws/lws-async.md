---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18ddc737f3b4abb2c6c7bad113ad3de2d99727a6311a97c5b7bec11526bfa195
title: Static Resources with async Functions Behave Inconsistently
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lightning-components-security/guides/lws/lws-async.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-async.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6427f2e55902b4ebdcd5987aa303a43af2e4d5e97693cf92a7f729571a76afa
products:
  - Security
---
# Static Resources with async Functions Behave Inconsistently

When you use `lightning/platformResourceLoader` and `ltng:require` in Lightning Web Components (LWC) to access static resources and Lightning Web Security (LWS) is enabled, it’s possible that some APIs in those static resources exhibit inconsistent behavior among various browsers.

When LWS is enabled, JavaScript `async/await` functions that are used from a static resource may not work consistently in certain browsers.

## Resolution

You can get around this issue by pre-compiling the code that’s in the static resource, so the async function is replaced by equivalent code.

These Babel plugins are recommended if you’re having issues with `async` functions in static resources. Refer to [@babel/plugin-transform-async-generator-functions](https://babeljs.io/docs/babel-plugin-transform-async-generator-functions#installation) and [@babel/plugin-transform-async-to-generator](https://babeljs.io/docs/babel-plugin-transform-async-to-generator) for syntax and other details.

- `@babel/plugin-transform-async-generator-functions@v7.29.7`
- `@babel/plugin-transform-async-to-generator@v7.29.7`

Alternatively, you can refactor to use another approach, such as JavaScript promises.

**See Also**

- [YouTube Video: Understanding Asynchronous JavaScript](https://www.youtube.com/watch?v=ytL4NXW_CGY)
