---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f960d45053b942f7e5c9ef8fcd7803acd931681618646dea6ef0c9d8cd21271
title: IsConsoleNavigation Context Wire Adapter for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/workspaceapi/sforce-api-console-lwc-isconsolenavigation.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-isconsolenavigation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c7328b2c4c6b33a5237efb18ec1562df8ea1ffcd4a24ecc93661c4add28b5d9
products:
  - Service Cloud
---



# IsConsoleNavigation Context Wire Adapter for Lightning Experience

Determines whether the app it’s used within uses console navigation. This wire adapter is available for Lightning Web Components (LWC) only.

To determine if the component is within a console app, use this wire adapter. If a caller component isn’t using the wire adapter inside a tab or subtab, the enclosing utility tab ID is null.

## LWC Sample Code

This component checks if it’s within a Lightning console app and returns the tab information using the `IsConsoleNavigation` wire adapter.

```javascript
import { LightningElement, wire } from 'lwc';
import { IsConsoleNavigation, getFocusedTabInfo } from 'lightning/platformWorkspaceApi';

export class ConsoleNavExample extends LightningElement {
    @wire(IsConsoleNavigation) isConsoleNavigation;

    async handleFocusTab() {
        if (!this.isConsoleNavigation) {
            return;
        }

        const { tabId } = await getFocusedTabInfo();
        // do something with the tabId
        });
    }
}
```

For another example that uses `IsConsoleNavigation`, see [closeTab()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-closetab.md).

To make your component available for use in a Lightning console app, specify the `lightning__AppPage` target in the [component’s configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-console-app.html).


## Response

If the current app uses console navigation, this method returns `true`, or `false` otherwise.

**See Also**  


-   [*LWC Dev Guide*: Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/guide/data-wire-service-about.html)

