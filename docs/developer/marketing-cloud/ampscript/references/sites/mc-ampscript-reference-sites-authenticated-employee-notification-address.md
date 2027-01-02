---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38024169c69f4a71ef90efa8a78d762477fc195ccf6687f05d8bb833684480a2
title: AuthenticatedEmployeeNotificationAddress()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/sites/mc-ampscript-reference-sites-authenticated-employee-notification-address.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sites/mc-ampscript-reference-sites-authenticated-employee-notification-address.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c55f1d472d573041358712d058349b6362440f4bf8038fb38e3e2b545fb998e2
products:
  - Marketing Cloud Engagement
---
# AuthenticatedEmployeeNotificationAddress()

Returns the email address of the current Marketing Cloud Engagement user. Use this function only with Microsites when using Sender Authenticated Redirection. Not for use with CloudPages.

## Availability

<table>
  <tr>
    <td>Marketing Cloud Engagement</td>
    <td>✅ Yes</td>
  </tr>
  <tr>
    <td>Marketing Cloud Next</td>
    <td>❌ No</td>
  </tr>
</table>

## Syntax

The `AuthenticatedEmployeeNotificationAddress()` function doesn’t accept any parameters.

## Usage

You can call this function without passing any parameters.

```
%%[ Output(AuthenticatedEmployeeNotificationAddress()) ]%%
```

The example outputs the email address of the Marketing Cloud Engagement user who is accessing the page.
