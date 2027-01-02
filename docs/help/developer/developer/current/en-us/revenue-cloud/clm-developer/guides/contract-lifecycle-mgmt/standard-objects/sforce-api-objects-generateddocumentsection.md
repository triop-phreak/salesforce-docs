---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 794096b618aa863e7f5897008fca59b20d144774e7306fe04aaeafc36104772e
title: GeneratedDocumentSection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/standard-objects/sforce-api-objects-generateddocumentsection.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-generateddocumentsection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ba2d33a66a61ceef64fcdad55367f785045f9ef115c066ab4e16d16b9d4e851
products:
  - Salesforce Contracts
---

# GeneratedDocumentSection

Represents a section of a generated document. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

## Fields

### DisplayHeaderFontStyle

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Default font style of a section header in the generated web document.

### DocumentTemplateClauseId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the document template clause association with the section.

This field is a relationship field.

**Relationship Name:** DocumentTemplateClause

**Refers To:** DocumentClause

### DocumentTemplateSectionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the associated document template section.

This field is a relationship field.

**Relationship Name:** DocumentTemplateSection

**Refers To:** DocumentTemplateSection

### GeneratedDocumentId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the generated document associated with the section.

This field is a relationship field.

**Relationship Name:** GeneratedDocument

**Relationship Type:** Master-detail

**Refers To:** GeneratedDocument (the master object)

### IsBeginSplitSection

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the section must be split in the generated web document.

The default value is `false`.

### IsEndSplitSection

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the section split must end in the generated web document.

The default value is `false`.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the section in the generated web document.

### SectionContent

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** The section content that's stored as HTML.

### SectionOrder

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The order of the section in the section’s hierarchy.

### SectionTypeSignatureContent

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** The tokens used for integration with eSignature applications.

### SplitSectionSequenceNumber

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The sequence of the section that's split in the generated web document.

### TemplateSectionContent

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** The content of the section in the original format.

### TokenList

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** The list of tokens used to define a section condition in the generated web document.

### XmlContent

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** The content of the section in the generated web document in the XML format.

