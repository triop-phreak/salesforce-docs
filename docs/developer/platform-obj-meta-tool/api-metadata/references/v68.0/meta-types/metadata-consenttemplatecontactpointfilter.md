---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6860ff3a1b28e82577e47223603d890dc498beb50b58f502107daf952a825427
title: ConsentTemplateContactPointFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-consenttemplatecontactpointfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-consenttemplatecontactpointfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 842c81e9c229fc5e17332973dca5835d82b88b26ac1a9d38f381fd5ba4f6070c
products:
  - Salesforce Platform
---

# ConsentTemplateContactPointFilter

Represents a filter that associates a consent template with a specific contact point type, used to restrict or define the applicable contact point types for a given consent template.

## Fields

### type

- **Type:** ContactPointEntityType (enumeration of type string)
- **Required:** Yes
- **Description:** Specifies the category of contact point to which this filter applies, such as email, phone, or address, as defined by the ContactPointEntityType enumeration.

## ContactPointEntityType Type

Represents the classification of a contact point, such as email, phone, or address.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyConsentTemplateContactPointFilter.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ConsentTemplateContactPointFilter xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyConsentTemplateContactPointFilter</fullName>
</ConsentTemplateContactPointFilter>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ConsentTemplateContactPointFilter</name>
    </types>
    <version>XX.0</version>
</Package>
```

