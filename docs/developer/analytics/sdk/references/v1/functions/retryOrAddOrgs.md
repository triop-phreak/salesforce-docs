---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08bda4521feee113c61f7aac645074fa6da301213c889ec7192bb856cd667132
title: "Function: retryOrAddOrgs()"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/functions/retryOrAddOrgs.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/retryOrAddOrgs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9aa07edab14c747bb3bd4948cc2969dda4d5c47d4bb293f3034f0912b56efebb
products:
  - Tableau Next
---
# Function: retryOrAddOrgs()

> **retryOrAddOrgs**(`orgConfigs`): `Promise`\<[`BootstrapResponse`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/BootstrapResponse.md)\>

Use this method to add or retry initialization for one or more Salesforce orgs.
The orgs are validated and merged using the specified configurations.
On completion, the SDK flow is restarted.

## Parameters

• **orgConfigs**: [`OrgConfig`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/OrgConfig.md)[]

A list of `OrgConfig` objects to add or retry.

## Returns

`Promise`\<[`BootstrapResponse`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/BootstrapResponse.md)\>

A promise that resolves with resulting states in a `OrgStatesMap`.

 ## Multi-org Usage

Use this function to add new orgs or retry failed ones after initial SDK initialization:

```javascript
import {retryOrAddOrgs, Status} from '@salesforce/analytics-embedding-sdk';

// Add new orgs or retry failed ones
const response = await retryOrAddOrgs([
    {
        authCredential: "https://org3.salesforce.com/secur/frontdoor.jsp?sid=123...",
        // Must be Lightning URL
        orgUrl: "https://org3.lightning.force.com"  
    },
    {
        authCredential: "https://org4.salesforce.com/secur/frontdoor.jsp?sid=123...",
        // Must be Lightning URL
        orgUrl: "https://org4.lightning.force.com"
    }
]);

// Check response status
if (response.status === Status.SUCCESS) {
    console.log('All orgs initialized successfully');
} else if (response.status === Status.PARTIAL_SUCCESS) {
    console.log('Some orgs initialized successfully');
    // Check individual org states
    response.orgStates?.forEach((state, orgUrl) => {
        console.log(`${orgUrl}: ${state.state}`);
    });
}
```

**note:** The response format is the same as `initializeAnalyticsSdk`, with `orgStates` containing the status of each org.