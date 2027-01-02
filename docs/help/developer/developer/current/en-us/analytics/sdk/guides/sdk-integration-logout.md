---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afa7b79140bbcaed6fcb79f56a0059d5123d16da0f24854d393406e7cde56853
title: Logout from Salesforce Orgs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/guides/sdk-integration-logout.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/guide/sdk-integration-logout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b6c54502d0df533bb4b17ccf467d6a2a2355cc69d85b147fb23ec2a73ce2b2d
products:
  - Tableau Next
---
# Logout from Salesforce Orgs

To provide user logout functionality, use the `logout` function to log out from one or more Salesforce orgs. The function returns a `LogoutResponse` with the same structure as `BootstrapResponse`.

```javascript
import { logout } from "@salesforce/analytics-embedding-sdk";

// Logout from all orgs
const response = await logout();

// Logout from specific orgs
const response = await logout([
  "https://org1.lightning.force.com",
  "https://org2.lightning.force.com",
]);

console.log(response.status); // 'Success', 'Partial Success', or 'Failure'
console.log(response.message); // Detailed logout message
```

### Example Logout Response

```json
{
  "message": "Log out for all orgs complete",
  "status": "Success",
  "orgStates": {
    "https://org1.lightning.force.com": {
      "state": "LOGGED_OUT",
      "reason": ""
    },
    "https://org2.lightning.force.com": {
      "state": "LOGGED_OUT",
      "reason": ""
    }
  }
}
```

**See Also**

- [`logout`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/logout.html)
- [`LogoutResponse`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/LogoutResponse.html)
