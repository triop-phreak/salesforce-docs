---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a0ce1b1da3feb7bc73d33ddd56aeabebe4c1a67cac778814faf9e1a45bc1edd
title: OcrTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-ocrtemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-ocrtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9023c2b157bda42c3e8e6c3e308a74fa4ce235f5fe2ed9da531c471bbe8354f8
products:
  - Salesforce Platform
---
# OcrTemplate

Represents the details of the mapping between a form and a Salesforce object using Intelligent Form Reader.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

OcrTemplate components have the suffix `.ocrTemplate` and are stored in the `ocrTemplates` folder.

## Version

Introduced in API version 52.0.

## Special Access Rules

To use this metadata type, your Salesforce org must have the AWSTextract1000LimitAddOn license.

## Fields

### active

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the OCR template is active (`true`) or not (`false`).

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the OCR template.

### documentType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The document type for which this template defines mappings.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for the OCR template.

### ocrTargetObjects

- **Type:** [OcrTargetObject[]](#ocrtargetobject-type)
- **Required:** No
- **Description:** Represents the details of the object to which information from a form is extracted and mapped.

### ocrTemplateSampleDocuments

- **Type:** [OcrTemplateSampleDocument[]](#ocrtemplatesampledocument-type)
- **Required:** No
- **Description:** Represents the details of a sample document or a document type that's used as a reference while extracting and mapping information from a customer form.

### pageCount

- **Type:** int
- **Required:** No
- **Description:** The number of pages in the form from which information is extracted.

### templateName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the OCR template.

## OcrSampleDocumentField Type

Represents the details of the field in a form whose value is extracted and mapped to a Salesforce object field.

### Fields

#### cellColumnNumber

- **Type:** int
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** The column number in the item with the cell storing this field’s value.

#### cellColumnSpanValue

- **Type:** int
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** The number of columns that span the cell storing this field’s value.

#### cellRowNumber

- **Type:** int
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** The row number in the item with the cell storing this field’s value.

#### cellRowSpanValue

- **Type:** int
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** The number of rows that span the cell storing this field’s value.

#### fieldLabelMaxX

- **Type:** double
- **Required:** No
- **Description:** A normalized coordinate representing the right edge of the bounding box of the key.

#### fieldLabelMaxY

- **Type:** double
- **Required:** No
- **Description:** A normalized coordinate representing the bottom edge of the bounding box of the key.

#### fieldLabelMinX

- **Type:** double
- **Required:** No
- **Description:** A normalized coordinate representing the left edge of the bounding box of the key.

#### fieldLabelMinY

- **Type:** double
- **Required:** No
- **Description:** A normalized coordinate representing the top edge of the bounding box of the key.

#### fieldValueName

- **Type:** string
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** The name of the referred field value.

#### isAutoExtractedValue

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Indicates whether the key is automatically extracted (`true`) or not (`false`). This field helps to distinguish auto-extracted keys from manual ones.

#### keyContent

- **Type:** string
- **Required:** No
- **Description:** The content in a particular area of the form, representing the field that is extracted by OCR.

#### ocrSampleDocument

- **Type:** string
- **Required:** Yes
- **Description:** Required. The associated OCR sample document is used as a reference while extracting and mapping information from a customer form.

#### ocrSampleDocumentPage

- **Type:** string
- **Required:** No
- **Description:** A collection of fields that define a page in the OCR sample document.

#### ocrSampleDocumentPageItem

- **Type:** [OcrSampleDocumentPageItem](#ocrsampledocumentpageitem-type)
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** A reference to the item on the sample document page containing this field's value.

## OcrSampleDocumentPageItem Type

Represents a foreign key reference to the item on the sample document page containing a value for the page item.

### Fields

#### hasHeader

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Indicates whether the OCR sample document page item has a header (`true`) or not (`false`). The default value is `false`.

#### sequenceNumber

- **Type:** int
- **Required:** Yes
- **Introduced:** API version 56.0
- **Description:** Required. The sequence number of the item on an OCR sample document page with multiple items.

#### title

- **Type:** string
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** The title of the OCR sample document page item.

#### type

- **Type:** ItemType (enumeration of type string)
- **Required:** Yes
- **Introduced:** API version 56.0
- **Description:** Required. Specifies the type of OCR sample document page item.

Valid value is `TABLE`.

## OcrTargetObject Type

Represents the details of the object to which information from a form is extracted and mapped.

### Fields

#### ocrTargetObjFieldMappings

- **Type:** [OcrTargetObjFieldMapping[]](#ocrtargetobjfieldmapping-type)
- **Required:** No
- **Description:** Represents the details of how information from a form field is mapped to fields in an object.

#### targetObject

- **Type:** string
- **Required:** Yes
- **Description:** Required. The object to which information from a form is mapped.

#### targetObjectRecordType

- **Type:** string
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** The developer name of the record type of the target object.

## OcrTargetObjFieldMapping Type

Represents the details of how information from a form field is mapped to fields in an object.

### Fields

#### ocrSampleDocField

- **Type:** [OcrSampleDocumentField](#ocrsampledocumentfield-type)
- **Required:** No
- **Description:** The details of the field in a form whose value is extracted and mapped to a Salesforce object field.

#### targetField

- **Type:** string
- **Required:** Yes
- **Description:** Required. The field to which information is mapped.

#### type

- **Type:** OcrMappingType (enumeration of type string)
- **Required:** Yes
- **Introduced:** API version 56.0
- **Description:** Required. Specifies the type of mapping. The default value is `FormField`.
- **Possible values:**
  - **FormField**
  - **TableColumn**

## OcrTemplateSampleDocument Type

Represents the details of a sample document or a document type that's used as a reference while extracting and mapping information from a customer form.

### Fields

#### ocrSampleDocument

- **Type:** string
- **Required:** No
- **Description:** The associated OCR sample document is used as a reference while extracting and mapping information from a customer form.

## Declarative Metadata Sample Definition

The following is an example of a OcrTemplate component.

```
<?xml version="1.0" encoding="UTF-8"?>
<OcrTemplate xmlns="http://soap.sforce.com/2006/04/metadata">
   <active>false</active>
   <documentType>Form</documentType>
   <masterLabel>Form Test 222</masterLabel>
   <ocrTargetObjects>
      <ocrTargetObjFieldMappings>
         <ocrSampleDocField>
            <cellColumnNumber>1</cellColumnNumber>
            <cellColumnSpanValue>1</cellColumnSpanValue>
            <cellRowNumber>1</cellRowNumber>
            <cellRowSpanValue>1</cellRowSpanValue>
             <fieldLabelMaxX>0.5975854</fieldLabelMaxX>
             <fieldLabelMaxY>0.46625894</fieldLabelMaxY>
             <fieldLabelMinX>0.5065626</fieldLabelMinX>
             <fieldLabelMinY>0.39605626</fieldLabelMinY>
             <keyContent>Last Name</keyContent>
             <ocrSampleDocument>image240</ocrSampleDocument>
             <ocrSampleDocumentPage>1</ocrSampleDocumentPage>
             <ocrSampleDocumentPageItem>
                <hasHeader>false</hasHeader>
                <sequenceNumber>1</sequenceNumber>
                <title>Table1</title>
                <type>TABLE</type>
            </ocrSampleDocumentPageItem>
        </ocrSampleDocField>
      <targetField>Account.Name</targetField>
      <type>TableColumn</type>
      </ocrTargetObjFieldMappings>
      <targetObject>Account</targetObject>
      <targetObjectRecordType>Account.X240</targetObjectRecordType>
   </ocrTargetObjects>
   <ocrTemplateSampleDocuments>
      <ocrSampleDocument>Form</ocrSampleDocument>
   </ocrTemplateSampleDocuments>
   <pageCount>10</pageCount>
   <templateName>Form Test</templateName>
</OcrTemplate>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
      <members>*</members>
      <name>OcrTemplate</name>
   </types>
   <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

