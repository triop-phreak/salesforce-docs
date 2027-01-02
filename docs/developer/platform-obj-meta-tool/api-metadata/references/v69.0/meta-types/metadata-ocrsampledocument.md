---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c41ee4f9bf86f0d4a7e52b075a174c64b510e38d780ecea1b76ab4a45a8b301
title: OcrSampleDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-ocrsampledocument.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-ocrsampledocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 021270af3e70436fe212305d2a6181c15f5a3de5b363de0d4e551c44de480ce4
products:
  - Salesforce Platform
---
# OcrSampleDocument

Represents the details of a sample document or a document type that's used as a reference while extracting and mapping information from a customer form.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

The OcrSampleDocument type doesn’t need to represent a real sample document. It can also be an abstract document that represents all documents of the same DocumentType. In such cases, the `contentAsset` and `documentHeight` fields are null.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

OcrSampleDocument components have the suffix `.ocrSampleDocument` and are stored in the `ocrSampleDocuments` folder.

## Version

OcrTemplate components are available in API version 52.0 and later.

## Special Access Rules

To use this metadata type, your Salesforce org must have the AWSTextract1000LimitAddOn license.

## Fields

### applicationType

- **Type:** OcrApplicationType (enumeration of type string)
- **Required:** No
- **Description:** The type of application using the OCR sample document.
- **Possible values:**
  - **EinsteinDocumentReader**
  - **Industries**

### contentAsset

- **Type:** string
- **Required:** No
- **Description:** The ID of the OCR sample document asset.

This field is null if the OcrSampleDocument is an abstract document representing the DocumentType.

### documentHeight

- **Type:** double
- **Required:** No
- **Description:** The normalized height of the OCR sample document page.

This field is null if the OcrSampleDocument is an abstract document representing the DocumentType.

### documentType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The type of the OCR sample document.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for the OCR sample document.

### ocrSampleDocumentFields

- **Type:** [OcrSampleDocumentField[]](#ocrsampledocumentfield-type)
- **Required:** No
- **Description:** The details of the field in a form whose value is extracted and mapped to a Salesforce object field.

### ocrSampleDocumentPages

- **Type:** [OcrSampleDocumentPage[]](#ocrsampledocumentpage-type)
- **Required:** No
- **Description:** A collection of fields that define a page in the OCR sample document.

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
- **Description:** Name of the referred field value.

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
- **Description:** Required. The associated OCR sample document used as a reference while extracting and mapping information from a customer form.

#### ocrSampleDocumentPage

- **Type:** string
- **Required:** No
- **Description:** A reference to a page of the OCR sample document that contains the key.

This field is null if the OcrSampleDocument is an abstract document representing the DocumentType.

#### ocrSampleDocumentPageItem

- **Type:** [OcrSampleDocumentPageItem](#ocrsampledocumentpageitem-type)
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** A reference to the item on the sample document page containing this field's value.

## OcrSampleDocumentPage Type

Represents a collection of fields that define a page in the OCR sample document. This type exists only if the OcrSampleDocument is a real sample document and not an abstract document representing the DocumentType.

### Fields

#### ocrSampleDocument

- **Type:** string
- **Required:** Yes
- **Description:** Required. The associated OCR sample document used as a reference while extracting and mapping information from a customer form.

#### ocrSampleDocumentPageItems

- **Type:** [OcrSampleDocumentPageItem[]](#ocrsampledocumentpageitem-type)
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** The collection of page items with the associated OCR sample document page.

#### pageHeight

- **Type:** double
- **Required:** No
- **Description:** The normalized height of the OCR sample document page.

#### pageNumber

- **Type:** int
- **Required:** Yes
- **Description:** Required. The page number of the page in the associated OCR sample document.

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
- **Description:** Required. Specifies the type of OCR sample document page item. Valid value is `TABLE`.

## Declarative Metadata Sample Definition

The following is an example of a OcrSampleDocument component.

```
<?xml version="1.0" encoding="UTF-8"?>
<OcrSampleDocument xmlns="http://soap.sforce.com/2006/04/metadata">
   <contentAsset>asset_01jpeg</contentAsset>
   <documentHeight>1.24</documentHeight>
   <documentType>Form</documentType>
   <masterLabel>Form</masterLabel>
   <ocrSampleDocumentFields>
   ...<cellColumnNumber>1</cellColumnNumber>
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
   </ocrSampleDocumentFields>
   <ocrSampleDocumentPages>
      <ocrSampleDocument>Form</ocrSampleDocument>
      <pageHeight>1.0</pageHeight>
      <pageNumber>1</pageNumber>
   </ocrSampleDocumentPages>
   <ocrSampleDocumentPages>
      <ocrSampleDocument>Form</ocrSampleDocument>
      <pageNumber>2</pageNumber>
   </ocrSampleDocumentPages>
</OcrSampleDocument>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
      <members>*</members>
      <name>DocumentType</name>
   </types>
   <types>
      <members>*</members>
      <name>ContentAsset</name>
   </types>
   <types>
      <members>*</members>
      <name>OcrSampleDocument</name>
   </types>
   <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

