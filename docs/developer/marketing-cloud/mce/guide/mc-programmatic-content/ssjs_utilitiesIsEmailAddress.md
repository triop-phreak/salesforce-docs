---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7390aa1c56ff43284cb1b4a7942dfd460b88b29d79a118dfa69dff72dc576b70
title: IsEmailAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesIsEmailAddress.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesIsEmailAddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0746d997829cace71ac0c12d4312a707c82354fe21ecb19b12eae72f4ffb5a81
products:
  - Marketing Cloud Engagement
---
# IsEmailAddress

## Overview

Takes the string passed to it and evaluates it to see if that string contains a valid email address. The function returns either a true or false value.

### Syntax

IsEmailAddress(1)

### Function Properties



| Ordinal | Type   |              | Description        |
| ------- | ------ | ------------ | ------------------ |
| **1**   | string | **Required** | String to evaluate |

## Example

In this sample code, the function evaluates the string to determine if it contains a valid email address:

```
IsEmailAddress("acruz@example.com");
```
