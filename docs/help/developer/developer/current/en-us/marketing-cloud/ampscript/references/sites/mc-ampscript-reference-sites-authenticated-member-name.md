---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38142b15f710865630a7fa765bffc2d671634a29f60c809f5a4519afa09bf6da
title: AuthenticatedMemberName()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/sites/mc-ampscript-reference-sites-authenticated-member-name.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sites/mc-ampscript-reference-sites-authenticated-member-name.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e49cb0e34680f1f77b4fec05aa2b9271f02b208e5be448560570230db443f637
products:
  - Marketing Cloud Engagement
---
# AuthenticatedMemberName()

Returns the member name of the authenticated landing page user. Use this function only with Microsites when using Sender Authenticated Redirection. Not for use with CloudPages.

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

The `AuthenticatedMemberName()` function doesn’t accept any parameters.

## Usage

You can call this function without passing any parameters.

```
%%[ Output(AuthenticatedMemberName()) ]%%
```

The example outputs the member name of the authenticated landing page user.
