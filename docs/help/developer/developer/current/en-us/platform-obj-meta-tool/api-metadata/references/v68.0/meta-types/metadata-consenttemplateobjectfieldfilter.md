---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c76677e6c24a87ca29d4b8703fe7ebea8686cf93a0e5cb113f61b8de141033a
title: ConsentTemplateObjectFieldFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-consenttemplateobjectfieldfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-consenttemplateobjectfieldfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f063c18bdc53ddbf8a629c181fee4871b3843f396a27ca3a31262f04aefc15a8
products:
  - Salesforce Platform
---

# ConsentTemplateObjectFieldFilter

Represents a filter that associates a specific field with an object within a consent template.

## Fields

### fieldRef

- **Type:** string
- **Required:** No
- **Description:** The API name of the field on the referenced object that this filter applies to within the consent template.

### objectRef

- **Type:** string
- **Required:** No
- **Description:** The API name of the object that this filter targets within the consent template.

## Declarative Metadata Sample Definition

This is an example of this component stored in the `MyConsentTemplateObjectFieldFilter.xml` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ConsentTemplateObjectFieldFilter xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyConsentTemplateObjectFieldFilter</fullName>
    <!-- <fieldRef>FieldRef</fieldRef> -->
    <!-- <objectRef>ObjectRef</objectRef> -->
</ConsentTemplateObjectFieldFilter>
```

This is a package.xml manifest example of this component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ConsentTemplateObjectFieldFilter</name>
    </types>
    <version>XX.0</version>
</Package>
```

