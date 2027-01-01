---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecbae9825cc685068e42c95d5ba1b4a268fbc5f97cb267253652a2ef58c8d728
title: User Interface API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/get-started/get-started-comp-api.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/get-started-comp-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f37d5c1dec301ba0accc02f827d63942a51d5599125c2977b3bc394e05527e6
products:
  - Experiences
---

# User Interface API

User Interface API allows you to get Salesforce record data into your Lightning web component. LWR sites don’t require anything special when developing your Lightning web components with User Interface API.

To learn more, check out the following topics in the Lightning Web Components Developer Guide.

-   [Use the Wire Service to Get Data](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.data_wire_service)
-   [`lightning/ui*Api` Wire Adapters and Functions](https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_ui_api)

**tip:** If your site is public or includes public pages, make sure that you also enable the following settings in the Administration workspace under Preferences.

-   **Allow guest users to access public APIs**

    Lets guest users access any Lightning web components that use the User Interface API, in addition to the API access that it already provides. Enable this setting to give guest users access to Salesforce CMS and record detail pages, such as Knowledge detail pages.


-   **Let guest users view asset files, library files, and CMS content available to the site**

    Lets guest users access Lightning web components that use `@salesforce/contentAssetUrl`.

