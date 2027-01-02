---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6e98824b76ecd8503ad1cc9645a633ef36f169e1f3b4c7596dde0edb55af8be
title: OcrSampleDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/metadata-api/intelligent-document-reader-meta-ocrsampledocument.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-meta-ocrsampledocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fd73300019588389376487a4f1f26ddcac915e489fe161caf4e9eb2e401e814
products:
  - Industry Solutions
---



# OcrSampleDocument

Represents the details of a sample document or a document type that's used as a reference while extracting and mapping information from a customer form.This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

The OcrSampleDocument type doesn’t need to represent a real sample document. It can also be an abstract document that represents all documents of the same DocumentType. In such cases, the `contentAsset` and `documentHeight` fields are null.

## File Suffix and Directory Location

OcrSampleDocument components have the suffix `.ocrSampleDocument` and are stored in the `ocrSampleDocuments` folder.

## Version

OcrTemplate components are available in API version 55.0 and later.

## Special Access Rules

To use this metadata type, your Salesforce org must have the AWSTextract1000LimitAddOn or IntelligentDocumentReaderAddOn license.

## Fields

### contentAsset

- **Field Type**: string
- **Description**: The ID of the OCR sample document asset.

**note:** This field is null if the OcrSampleDocument is an abstract document representing the DocumentType.

### documentHeight

- **Field Type**: double
- **Description**: The normalized height of the OCR sample document page.

**note:** This field is null if the OcrSampleDocument is an abstract document representing the DocumentType.

### documentType

- **Field Type**: string
- **Description**: Required. The type of the OCR sample document.

### masterLabel

- **Field Type**: string
- **Description**: Required. The label for the OCR sample document.

### ocrSampleDocumentFields

- **Field Type**: [OcrSampleDocumentField](#ocrsampledocumentfield)[]
- **Description**: The details of the field in a form whose value is extracted and mapped to a Salesforce object field.

### ocrSampleDocumentPages

- **Field Type**: [OcrSampleDocumentPage](#ocrsampledocumentpage)[]
- **Description**: A collection of fields that define a page in the OCR sample document.

## OcrSampleDocumentField

Represents the details of the field in a form whose value is extracted and mapped to a Salesforce object field.

### cellColumnNumber

- **Field Type**: int
- **Description**: The column number in the item with the cell storing this field’s value. Available in API version 56.0 and later.

### cellColumnSpanValue

- **Field Type**: int
- **Description**: The number of columns that span the cell storing this field’s value. Available in API version 56.0 and later.

### cellRowNumber

- **Field Type**: int
- **Description**: The row number in the item with the cell storing this field’s value. Available in API version 56.0 and later.

### cellRowSpanValue

- **Field Type**: int
- **Description**: The number of rows that span the cell storing this field’s value. Available in API version 56.0 and later.

### fieldLabelMaxX

- **Field Type**: double
- **Description**: A normalized coordinate representing the right edge of the bounding box of the key.

### fieldLabelMaxY

- **Field Type**: double
- **Description**: A normalized coordinate representing the bottom edge of the bounding box of the key.

### fieldLabelMinX

- **Field Type**: double
- **Description**: A normalized coordinate representing the left edge of the bounding box of the key.

### fieldLabelMinY

- **Field Type**: double
- **Description**: A normalized coordinate representing the top edge of the bounding box of the key.

### fieldValueName

- **Field Type**: string
- **Description**: Name of the referred field value. Available in API version 56.0 and later.

### isAutoExtractedValue

- **Field Type**: boolean
- **Description**: Indicates whether the key is automatically extracted (`true`) or not (`false`). Available in API version 57.0 and later.

**note:** This field helps to distinguish auto-extracted keys from manual ones.

### keyContent

- **Field Type**: string
- **Description**: The content in a particular area of the form, representing the field that is extracted by OCR.

### ocrSampleDocument

- **Field Type**: string
- **Description**: Required. The associated OCR sample document used as a reference while extracting and mapping information from a customer form.

### ocrSampleDocumentPage

- **Field Type**: string
- **Description**: A reference to a page of the OCR sample document that contains the key.

**note:** This field is null if the OcrSampleDocument is an abstract document representing the DocumentType.

### ocrSampleDocumentPageItem

- **Field Type**: [OcrSampleDocumentPageItem](#ocrsampledocumentpageitem)[]
- **Description**: A reference to the item on the sample document page containing this field's value. Available in API version 56.0 and later.

## OcrSampleDocumentPage

Represents a collection of fields that define a page in the OCR sample document. This type exists only if the OcrSampleDocument is a real sample document and not an abstract document representing the DocumentType.

### ocrSampleDocument

- **Field Type**: string
- **Description**: Required. The associated OCR sample document used as a reference while extracting and mapping information from a customer form.

### ocrSampleDocumentPageItems

- **Field Type**: [OcrSampleDocumentPageItem](#ocrsampledocumentpageitem)[]
- **Description**: The collection of page items with the associated OCR sample document page. Available in API version 56.0 and later.

### pageHeight

- **Field Type**: double
- **Description**: The normalized height of the OCR sample document page.

### pageNumber

- **Field Type**: integer
- **Description**: Required. The page number of the page in the associated OCR sample document.

## OcrSampleDocumentPageItem

Represents a foreign key reference to the item on the sample document page containing a value for the page item.

### hasHeader

- **Field Type**: boolean
- **Description**: Indicates whether the OCR sample document page item has a header (`true`) or not (`false`). Available in API version 56.0 and later.
- **Default value**: `false`

### sequenceNumber

- **Field Type**: int
- **Description**: Required. The sequence number of the item on an OCR sample document page with multiple items. Available in API version 56.0 and later.

### title

- **Field Type**: string
- **Description**: The title of the OCR sample document page item. Available in API version 56.0 and later.

### type

- **Field Type**: ItemType (enumeration of type string)
- **Description**: Required. Specifies the type of OCR sample document page item. Valid value is `TABLE`. Available in API version 56.0 and later.

## Declarative Metadata Sample Definition

The following is an example of a OcrSampleDocument component.



```xml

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



```xml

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



### Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).
