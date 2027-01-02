---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 909fbc2dcadcc7f41f763021facb9bd8fe2637911acdfd110e2f5af7a8366596
title: Configure Flicker Defense
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/web-integration/configure-web-personalization/configure-flicker-defense.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/configure-flicker-defense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95028b706b95ed6669d2af8acbb3c39a9e35b5a2335614ca430a6a59f5af8ea6
products:
  - Salesforce Personalization
---
# Configure Flicker Defense

Page flicker is a visible glitch that occurs when a web page loads or updates content, causing it to flash or change content rapidly. This issue is common in personalization or A/B testing scenarios, where a web page’s original content is displayed momentarily before being replaced with personalized or variant versions of content.

The `FlickerDefenseConfig` interface helps prevent page flicker caused by rendering personalized content returned by Personalization on web pages.

## FlickerDefenseConfig Interface

The `FlickerDefenseConfig` interface defines the configuration settings for Flicker Defender.

```javascript
export interface FlickerDefenseConfig {
    redisplayTimeoutMilliseconds: number
    renderPersonalizationAfterTimeoutElapsed: boolean
}

export const DEFAULT_FLICKER_DEFENSE_CONFIG = {
    redisplayTimeoutMilliseconds: 2000,
    renderPersonalizationAfterTimeoutElapsed: false
}
satisfies FlickerDefenseConfig
```

The `FlickerDefenseConfig` interface includes the properties in this table.

| Property                                   | Description                                                                                                    | Type    | Default Value |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------- | ------- | ------------- |
| `redisplayTimeoutMilliseconds`             | The time (in milliseconds) to wait before redisplaying hidden elements on the page                             | Number  | `2000`        |
| `renderPersonalizationAfterTimeoutElapsed` | Determines whether to proceed with or block the rendering of personalized content after the timeout has lapsed | Boolean | `false`       |

## Custom Configuration

You can customize Flicker Defense by specifying your own values for `redisplayTimeoutMilliseconds` and `renderPersonalizationAfterTimeoutElapsed`, as shown in this example.

```javascript
export interface FlickerDefenseConfig {
    redisplayTimeoutMilliseconds: 3000
    renderPersonalizationAfterTimeoutElapsed: true
}
```

**note:** The default values provided in the Flicker Defense configuration is sufficient for most use cases. Modify these values only if necessary.
