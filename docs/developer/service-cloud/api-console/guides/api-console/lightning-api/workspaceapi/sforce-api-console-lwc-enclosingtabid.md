---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a87d8b48da31bb1218dd94445a9fb64ec82521793f3aa590f016ea9b93ba13c
title: EnclosingTabId Context Wire Adapter for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/workspaceapi/sforce-api-console-lwc-enclosingtabid.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lwc-enclosingtabid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e94cc181e737aefd21849bd128c9cd627dde2ae364ea64b4cc98b07e01b35e53
products:
  - Service Cloud
---



# `EnclosingTabId` Context Wire Adapter for Lightning Experience

Returns the ID of the enclosing tab or subtab. This wire adapter is available for Lightning Web Components (LWC) only.

To determine if the component is within a tab or subtab, use this context wire adapter. If a caller component isn’t using the wire adapter inside a tab or subtab, the enclosing utility tab ID is null.

**tip:** To retrieve information about the tab or the subtab that a component is rendered in, first use `EnclosingTabId` instead of [`getFocusedTabInfo()`](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-getfocusedtabinfo.md). Then call [`getTabInfo()`](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-gettabinfo.md) and use the enclosing tab’s ID as the argument. By using `EnclosingTabId`, you make sure that the correct tab ID is returned when you work with lifecycle hooks such as `renderedCallback()` or `connectedCallback()`.

## LWC Sample Code

To get the ID of the enclosing tab in LWC, use the `EnclosingTabId` wire adapter.

This component retrieves the enclosing tab ID and closes the tab.

```javascript
import { LightningElement, wire } from 'lwc';
import { EnclosingTabId, closeTab } from 'lightning/platformWorkspaceApi';

export class CloseEnclosingTabExample  extends LightningElement {
    @wire(EnclosingTabId) enclosingTabId;

    handleClick() {
        // Ensure that we have a tab open
        if (!this.enclosingTabId) {
            return;
        }
        closeTab(this.enclosingTabId);
    }
}
```

For another example that uses the `EnclosingTabId` wire adapter, see [openSubtab()](https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-opensubtab.md).

To make your component available for use in a Lightning console app, specify the `lightning__AppPage` target in the [component’s configuration file](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-console-app.html).


## Response

This method returns a promise that, upon success, resolves to the `tabId` of the enclosing tab, if within a tab. If not within a tab, this method resolves to `false` upon success.

**See Also**  


-   [*LWC Dev Guide*: Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/guide/data-wire-service-about.html)

