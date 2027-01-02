---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 989a47e79b70ca4051f0131e160493d629be40895cd348a32d3386dd41f014a4
title: Base Lightning Component Limitations in LWR Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/get-started/get-started-comp-limitations.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/get-started-comp-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 209d671e3409cd84779fe5c426b058ab2cb3b20c0cb1c5251a27b0fd460fafd2
products:
  - Experiences
---

# Base Lightning Component Limitations in LWR Sites

In LWR sites for Experience Cloud, you can use most of the components in the Lightning Component Library, but there are some limitations.

The lightning-input-field component (including when it’s used within another component):

-   Doesn’t support lookup search in LWR sites viewed on desktop computer
-   Is unsupported in LWR sites viewed on mobile devices

These components and events are unsupported:

-   lightning-emp-api
-   lightningsnapin components
-   platform-show-toast-event, but you can use [toast-container](https://developer.salesforce.com/docs/component-library/bundle/lightning-toast-container/documentation)

These features are unsupported:

-   Opening files, as described in [Open Files](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.use_open_files) in the Lightning Web Components Developer Guide
-   Using panels or modals

**tip:** See an example of lightning-messageService in `codeSamples/messageService` in the [code sample files](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/intro/intro-resources.md#code-sample-files).

