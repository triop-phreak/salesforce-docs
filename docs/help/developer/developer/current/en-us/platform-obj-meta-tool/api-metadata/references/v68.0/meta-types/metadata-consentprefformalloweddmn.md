---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e43a4d3f87708c9eb3673c5b27b82101d1a1a2928861d55ca203ddbc6f34ce1
title: ConsentPrefFormAllowedDmn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-consentprefformalloweddmn.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-consentprefformalloweddmn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6510fc604011c0b82f1a84d18935bb78d711c5646d3e7b3a2f362d532ebf32b
products:
  - Salesforce Platform
---
# ConsentPrefFormAllowedDmn

Represents a domain allowed to host a consent preference form, defined by a URL pattern.

## Fields

### urlPattern

- **Type:** string
- **Required:** Yes
- **Description:** The URL pattern that identifies a domain allowed to host the consent preference form.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyConsentPrefFormAllowedDmn.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ConsentPrefFormAllowedDmn xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyConsentPrefFormAllowedDmn</fullName>
    <urlPattern>UrlPattern</urlPattern>
</ConsentPrefFormAllowedDmn>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ConsentPrefFormAllowedDmn</name>
    </types>
    <version>XX.0</version>
</Package>
```

