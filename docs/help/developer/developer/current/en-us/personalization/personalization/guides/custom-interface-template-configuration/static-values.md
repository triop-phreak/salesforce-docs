---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b3fae1be9bd19a1b474837e8664bf8243d5af29dc52358be4d3172de2c90bbc
title: Static Values
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/custom-interface-template-configuration/static-values.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/static-values.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75a72b6182048871e8778fce9a35545e620811b283846a6989122c62996c7990
products:
  - Salesforce Personalization
---
# Static Values

The configuration system can also output static text meant to help a user operate the interface such as, documentation, explanations, or even a dynamically calculated phrase.

```typescript
readonly staticText = "This text will appear in the output"
```

Using fat arrow functions, you can also make the output text dynamic.

```typescript
name : string;
readonly output = () => `Hello ${this.name}!`;
```
