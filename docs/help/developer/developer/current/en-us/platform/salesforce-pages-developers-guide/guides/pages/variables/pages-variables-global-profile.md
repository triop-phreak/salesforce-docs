---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 067536d0cb555c9ad357f94539a70945cbe105382563358416ad88761cc0f0b9
title: $Profile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/variables/pages-variables-global-profile.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-profile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9e846f88f94f9eba5e1af720530e5e9b0078ca6e718b4ac2409b286e6ab586b
products:
  - Salesforce Platform
---

# $Profile

A global merge field type to use when referencing information about the current user’s profile. Use profile merge fields to reference information about the user’s profile such as license type or name.

## Usage

Use dot notation to access your organization’s information.

Note that you can’t use the following `$Profile` values in Visualforce:

-   `LicenseType`
-   `UserType`

## Example

```visualforce
{!$Profile.Id}
{!$Profile.Name}
```

