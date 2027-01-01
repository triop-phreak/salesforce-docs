---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f4a951dac2df429ca4721f5f9196993493e4331966053813264e90d762461e4
title: Sitemap Initialization and Module Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_sitemap_initialization_and_module_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_initialization_and_module_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6664b83a308b463742020f6539b001b99da48019a64f82c61d7edb084736088c
description: The Marketing Cloud Personalization Web SDK and Data 360 Web SDK initialization patterns differ. The Data 360 Web SDK also includes specialized modules to enable specific functions like Web Personalization Manager and flicker defense. Use these examples when modifying the Data 360 Web SDK.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Sitemap Initialization and Module Settings

The Marketing Cloud Personalization Web SDK and Data 360 Web SDK initialization patterns differ. The Data 360 Web SDK also includes specialized modules to enable specific functions like Web Personalization Manager and flicker defense. Use these examples when modifying the Data 360 Web SDK.

## Web SDK Init Differences

The Marketing Cloud Personalization Web SDK supports two initialization pattern options. The Data 360 Web SDK uses only one.

```javascript
Example: Marketing Cloud Personalization Initialization Pattern (Option 1)// Pattern uses init()
SalesforceInteractions.init({
  cookieDomain: '.example.com',
  consents: [...]
});
```

```javascript
Example: Marketing Cloud Personalization Initialization Pattern (Option 2)// Pattern uses configure() for beacon config (MCIS module)
Evergage.configure({
  account: 'myaccount',
  dataset: 'mydataset',
  siteConfigVersion: 1
}, callback);
```

```javascript
Example: Data 360 Initialization Pattern// Single init pattern
SalesforceInteractions.init({
  cookieDomain: '.example.com',
  personalization: { ... }
  consents: [...]
});
```

## Data 360 Web SDK Module Enablement

The Data 360 Web SDK includes a module that enables Web Personalization Manager (WPM) experiences and provides flicker defense capabilities. In addition to `cookieDomain` and `consents`, the Data 360 `init()` method accepts an optional `personalization` object for programmatic configuration of these features.

```javascript
SalesforceInteractions.init({
  cookieDomain: '.example.com',
  consents: [...],
  personalization: {
    dataspace: 'your_dataspace_name',  // Optional: The Data 360 data space to use for personalization (default is 'default')

    // Flicker defense configuration
    flickerDefense: {
      enabled: true,  // Enables or disables flicker defense (default: true when WPM is active)
      selector: 'body', // CSS selector for elements to hide during personalization load
      timeoutMs: 3000          // Maximum time (in ms) to wait before revealing content
    },

    // Web Personalization Manager (WPM) configuration
    wpm: {
      enabled: true            // Enable/disable WPM experience loading
    }
  }
});
```