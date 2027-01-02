---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51a0b6a544f21465c54f8cef2125997ba793e70d3a42e48ee1f54e64ca510090
title: OcrTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/metadata-api/intelligent-document-reader-meta-ocrtemplate.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-meta-ocrtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2319ed73d8afe0184da4f946575eeb6875684947d4ef330fdfdadfc730200496
products:
  - Industry Solutions
---



# OcrTemplate

Represents the details of the mapping between a form and a Salesforce object using Intelligent Document Reader.This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## File Suffix and Directory Location

OcrTemplate components have the suffix `.ocrTemplate` and are stored in the `ocrTemplates` folder.

## Version

OcrTemplate components are available in API version 55.0 and later.

## Special Access Rules

To use this metadata type, your Salesforce org must have the AWSTextract1000LimitAddOn or IntelligentDocumentReaderAddOn license.

## Fields

### active

- **Field Type**: boolean
- **Description**: Indicates whether the OCR template is active (`true`) or not (`false`).

### description

- **Field Type**: string
- **Description**: The description of the OCR template.

### documentType

- **Field Type**: string
- **Description**: Required. The document type for which this template defines mappings.

### masterLabel

- **Field Type**: string
- **Description**: Required. The label for the OCR template.

### ocrTargetObjects

- **Field Type**: [OcrTargetObject](#ocrtargetobject)[]
- **Description**: Represents the details of the object to which information from a form is extracted and mapped.

### ocrTemplateSampleDocuments

- **Field Type**: [OcrTemplateSampleDocument](#ocrtemplatesampledocument)[]
- **Description**: Represents the details of a sample document or a document type that's used as a reference while extracting and mapping information from a customer form.

### pageCount

- **Field Type**: integer
- **Description**: The number of pages in the form from which information is extracted.

### templateName

- **Field Type**: string
- **Description**: Required. The name of the OCR template.

## OcrTargetObject

Represents the details of the object to which information from a form is extracted and mapped.

### ocrTargetObjectFieldMappings

- **Field Type**: [OcrTargetObjFieldMapping](#ocrtargetobjfieldmapping)[]
- **Description**: Represents the details of how information from a form field is mapped to fields in an object.

### targetObject

- **Field Type**: string
- **Description**: Required. The object to which information from a form is mapped.

### targetObjectRecordType

- **Field Type**: string
- **Description**: The developer name of the record type of the target object. Available in API version 56.0 and later.

## OcrTargetObjFieldMapping

Represents the details of how information from a form field is mapped to fields in an object.

### ocrSampleDocField

- **Field Type**: [OcrSampleDocumentField](#ocrsampledocumentfield)[]
- **Description**: The details of the field in a form whose value is extracted and mapped to a Salesforce object field.

### targetField

- **Field Type**: string
- **Description**: Required. The field to which information is mapped.

### type

- **Field Type**: OcrMappingType (enumeration of type string)
- **Description**: Required. Specifies the type of mapping. Available in API version 56.0 and later.
- **Default value**: `FormField`
- **Possible values**:

  - `FormField`
  - `TableColumn`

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
- **Description**: The name of the referred field value. Available in API version 56.0 and later.

### keyContent

- **Field Type**: string
- **Description**: The content in a particular area of the form, representing the field that is extracted by OCR.

### ocrSampleDocument

- **Field Type**: string
- **Description**: Required. The associated OCR sample document used as a reference while extracting and mapping information from a customer form.

### ocrSampleDocumentPage

- **Field Type**: string
- **Description**: A collection of fields that define a page in the OCR sample document.

### ocrSampleDocumentPageItem

- **Field Type**: [OcrSampleDocumentPageItem](#ocrsampledocumentpageitem)[]
- **Description**: A reference to the item on the sample document page containing this field's value. Available in API version 56.0 and later.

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

## OcrTemplateSampleDocument

Represents the details of a sample document or a document type that's used as a reference while extracting and mapping information from a customer form.

### ocrSampleDocument

- **Field Type**: string
- **Description**: The associated OCR sample document used as a reference while extracting and mapping information from a customer form.

## Declarative Metadata Sample Definition

The following is an example of a OcrTemplate component.



```xml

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



```xml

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



### Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).
