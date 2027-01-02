---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9f0886c9c4de12a9ad6f893b101dcac1307573754be7ddc6615f144d27fdc7e
title: LWS-Compliant JavaScript Libraries
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/js/js-third-party-strict-mode.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/js-third-party-strict-mode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b64a071abba99fb465751b83b5cb8acc1d8c98724c707729eb3ad20be4b8d650
products:
  - Salesforce Platform
---
# LWS-Compliant JavaScript Libraries

Most third-party libraries run as expected when Lightning Web Security (LWS) is enabled.

However, some libraries need minor changes. See [Third-Party Library Considerations for LWS](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-js.html).

If the library isn’t compliant, ask the library maintainers to update the code to comply with LWS, or, if the project is open-source, contribute the changes yourself. Another option is to fork the repository, make the changes, and build your own version of the library. It's your responsibility to make sure any third-party libraries work with your Lightning components before deployment.
