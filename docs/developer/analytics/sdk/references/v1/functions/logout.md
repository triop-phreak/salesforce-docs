---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ab09b9e931354bae901c9b28501b2a42a59db38bbcdb6ca4c8eba26e5c0da04
title: "Function: logout()"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/functions/logout.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/logout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53d4b3de30f14a305c19171fd4937dfcdf801a422cf9c5cdafce4181fb6568f2
products:
  - Tableau Next
---
# Function: logout()

> **logout**(`orgIdentifiers`?): `Promise`\<[`LogoutResponse`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/LogoutResponse.md)\>

Ends the session for the logged-in user and user will wait for promise resolution

## Parameters

• **orgIdentifiers?**: `string`[]

An array of org URLs to logout. If not provided, this logs out of all orgs.

## Returns

`Promise`\<[`LogoutResponse`](https://developer.salesforce.com/docs/analytics/sdk/references/type-aliases/LogoutResponse.md)\>

A promise that resolves with logout status, message, and org states.

## Example

```typescript
const result = await logout(['https://org1.my.salesforce.com']);
console.log(result.status); // 'SUCCESS', 'PARTIAL_SUCCESS', or 'FAILURE'
console.log(result.message); // Detailed message about logout results
console.log(result.orgStates); // Map of org states after logout
```

 ## Multi-org Logout

In multi org scenarios, you can log out from specific orgs or all orgs:

```javascript
import {logout, Status} from '@salesforce/analytics-embedding-sdk';

// Logout from specific orgs
const response = await logout([
    'https://org1.lightning.force.com',
    'https://org2.lightning.force.com'
]);

// Logout from all orgs (omit the parameter)
const allLogoutResponse = await logout();

// Check logout status
if (response.status === Status.SUCCESS) {
    console.log('All specified orgs logged out successfully');
} else if (response.status === Status.PARTIAL_SUCCESS) {
    console.log('Some orgs logged out successfully');
    // Check individual org states
    response.orgStates?.forEach((state, orgUrl) => {
        console.log(`${orgUrl}: ${state.state}`);
    });
}
```


**note:** Invalid org URLs are silently ignored. Only valid orgs that were previously initialized will be logged out.

