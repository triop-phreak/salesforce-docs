---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0834d308c2f0f937eb33aa2c92e66a35ab6fdd04fc9bc7079cb40985a7170b55
title: Analytics Interaction Gtag
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/forceCommunity/analyticsInteractionGtag/forceCommunity-analytics-interaction-gtag.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/forceCommunity-analytics-interaction-gtag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76482889081f350aa43c5ffefaa1f7bc8ebd81ba67d6eeea8564a3a98a01c06b
products:
  - Salesforce Platform
---
# Analytics Interaction Gtag

**`forceCommunity:analyticsInteractionGtag`**

Tracks events that are triggered by custom components in Aura-based Experience Builder sites and sends the data to Google Analytics.

**For Use In**

Experience Builder Sites


**Develop**


This example creates a custom button and includes the `forceCommunity:analyticsInteractionGtag` event in the button's client-side controller. Clicking the button sends event data to Google Analytics.

```javascript
handleClick : function(cmp, event, helper) {
            var analyticsInteraction = $A.get("e.forceCommunity:analyticsInteractionGtag");
            analyticsInteraction.setParams({
                event : 'click',
                event_category : 'Button',
                event_label : 'Winter Campaign Button',
                value: 200
            });
            analyticsInteraction.fire();
        }
```

This example sends a user timing event to Google Analytics indicating that it took 3549 milliseconds for the current web page to load all external JavaScript dependencies. (Credit to Google Analytics documentation.)

```javascript
handleClick : function(cmp, event, helper) {
            if (window.performance) {
              // Gets the number of milliseconds since page load
              // (and rounds the result since the value must be an integer).
              var timeSincePageLoad = Math.round(performance.now());

              var analyticsInteraction = $A.get("e.forceCommunity:analyticsInteractionGtag");
              analyticsInteraction.setParams({
                  event : 'timing_complete',
                  name : 'load',
                  value : 3549,
                  event_category: 'JS Dependencies',
                  event_label: 'Google CDN'
              });
              analyticsInteraction.fire();
            }
        }
```

This example sends an exception event to Google Analytics if the divisor y is zero. (Credit to Google Analytics documentation.)

```
handleClick : function(cmp, event, helper) {
            var x = component.get("v.x");
            var y = component.get("v.y");

            try {
                var r = divide(x, y);
            } catch(err) {
                var analyticsInteraction = $A.get("e.forceCommunity:analyticsInteractionGtag");
                analyticsInteraction.setParams({
                    event : 'exception',
                    description : err,
                    fatal : false
                });
                analyticsInteraction.fire();
            }
        }
```

This event is supported in Aura-based Experience Builder sites only. To enable event tracking, add your Google Analytics tracking ID in Settings | Advanced in Experience Builder and publish the site.



**Specifications**

## Attributes

| Name             | Description                                                                                                                                                                        | Type    | Default | Required                                     |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ------- | -------------------------------------------- |
| `description`    | A description of the error.                                                                                                                                                        | string  |         |                                              |
| `event`          | The string that will appear as the event action in Google Analytics Event reports.                                                                                                 | string  |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `event_category` | An event category is a name that you supply as a way to group objects that you want to analyze. Also, a string for categorizing all user timing variables into logical groups.     | string  |         |                                              |
| `event_label`    | Provides additional information for events that you want to analyze. Also, a string that can be used to add flexibility in visualizing user timings in the reports.                | string  |         |                                              |
| `fatal`          | True if the error was fatal.                                                                                                                                                       | boolean |         |                                              |
| `name`           | A string to identify the variable being recorded. Required for 'timing_complete' event.                                                                                            | string  |         |                                              |
| `value`          | An integer used to assign a numerical value to a page object. Also, he number of milliseconds in elapsed time to report to Google Analytics. Required for 'timing_complete' event. | integer |         |                                              |


