---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 530b9acc270ab4bce13602dafdf2480ab32774f9df20637759a32644000c80d7
title: Look Up Distortion Details in Lightning Web Security Distortion Viewer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lightning-components-security/guides/lws/lws-tools-distortion-viewer.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-tools-distortion-viewer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4946c4c32b4ea8c869bac8bd58c36da173c3be2bc2ebab8e445de4712e9b035
products:
  - Security
---
# Look Up Distortion Details in Lightning Web Security Distortion Viewer

To help prevent insecure behavior, Lightning Web Security (LWS) applies distortions to code running in a JavaScript sandbox. LWS Distortion Viewer describes the distortion by explaining the vulnerability of the affected API, and the distorted behavior that mitigates the vulnerability. Then you can modify your JavaScript code so that any unwanted distortions that affect your components are avoided.

LWS Distortion Viewer shows the JavaScript APIs that LWS blocks or modifies. If an API isn’t listed here, LWS allows the API’s native behavior. For more information about distortions, see [How Lightning Web Security Works](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-architecture.md).

LWS Distortion Viewer is available in the Tools area of the [DX Developer Center](https://developer.salesforce.com/developer-centers/developer-experience) and the [LWC Developer Center](https://developer.salesforce.com/developer-centers/lightning-web-components).

Here’s a direct link to the tool: [https://developer.salesforce.com/tools/lws-distortion-viewer](https://developer.salesforce.com/tools/lws-distortion-viewer).

![LWS Distortion Viewer with open document](https://developer.salesforce.com/media/lws-distortion-viewer.png)

LWS Distortion Viewer lists the distortions for JavaScript APIs alphabetically by object name, along with a number that indicates the number of APIs that are distorted for the object. Select an object, and then click an API to view information about the API distortion.

**tip:** For information about solving some issues with your code after LWS distortions are applied, see [Troubleshoot Issues Related to Lightning Web Security](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-troubleshoot.md).
