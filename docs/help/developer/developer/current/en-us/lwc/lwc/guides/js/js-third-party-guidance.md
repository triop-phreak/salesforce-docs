---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a5df60f6f4e2d12e0ebc54a4b89fc365ab7dd3268b282cd032a44e30311517d
title: Determine Whether a JavaScript Library Is Locker-Compliant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/js/js-third-party-guidance.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/js-third-party-guidance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 311467dbb28334bb72547b39abe10750ba9c3ad28f888ba35c89f4540ff21107
products:
  - Salesforce Platform
---
# Determine Whether a JavaScript Library Is Locker-Compliant

Use this guide to determine if a third-party JavaScript library is compatible with Lightning Locker.

**note:** This guide applies when an org is using Lightning Locker. If an org has [enabled Lightning Web Security](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-enable.html) (LWS), most third-party JavaScript libraries work as expected without changes. However, libraries that set `"use strict"` explicitly require changes to work with LWS. See [Third-Party Library Considerations for LWS](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-js.html).

Any library used by your component must meet the same Lightning Locker requirements as your component.

- Avoid direct DOM manipulation across namespaces. See [DOM Access Containment](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-dom.html).
- Support JavaScript ES5 strict mode as described in [JavaScript Strict Mode Enforcement](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/js-strict-mode-intro.html).
- Avoid JavaScript APIs that are blocked by Lightning Locker as shown in the [Locker API Viewer](https://developer.salesforce.com/docs/component-library/tools/locker-service-viewer) described in [Lightning Locker Tools](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-tools.html).

To determine if a third-party library is compliant with Lightning Locker, we recommend these steps.

1.  Create a small sample app that uses the library.
2.  Verify that the library loads without error and that you can call basic functionality.
3.  Use [Locker Console](https://developer.salesforce.com/docs/component-library/tools/locker-service-console) with Locker enabled.
4.  Check for these common violations:

    - Declaring a variable that becomes global

      - : Strict mode disallows variables from becoming global variables. To avoid violating this rule, in the library, explicitly attach a library global to `window`.

        ```javascript
        window.myLib = (function () {
          return {
            myFunction: function (a, b) {
              return a * b;
            },
          };
        })();
        ```

    - CSP violations

      - : Scan code for any usages of `eval()`, `new Function()`, or `<script>` tags.

    - DOM access violations

      - : Libraries are blocked if they attempt to do broad scans of the DOM instead of manipulating only the elements passed to their APIs. If the library manipulates the DOM, you can add the `lwc:dom="manual"` directive to a native HTML element to allow it, as described in [Use Third-Party JavaScript Libraries](https://developer.salesforce.com/docs/platform/lwc/js/js-third-party-library.md).

    - Use of non-standard or unsupported DOM APIs

      - : See the APIs marked Supported and Not Supported in the [Locker API Viewer](https://developer.salesforce.com/docs/component-library/tools/locker-service-viewer).

If the library isn’t compliant, ask the library maintainers to update the code to comply with Lightning Locker, or, if the project is open-source, contribute the changes yourself. Another option is to fork the repository, make the changes, and build your own version of the library. It's your responsibility to make sure any third-party libraries work with your Lightning web components before deployment.
