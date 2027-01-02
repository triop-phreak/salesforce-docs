---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ded4cde90f4b7661034cf6e4fe018f609408e58f8c977765eca21551b1117fa0
title: JSONGenerator Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/jsongenerator/apex-class-system-jsongenerator.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-jsongenerator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fa5e8771c99b13d5adc1118cc4c4c7e925eb4af69837b1c7f58a19f8f78781c
products:
  - Salesforce Platform
---

# JSONGenerator Class

Contains methods used to serialize objects into JSON content using the standard JSON encoding.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

The `System.JSONGenerator` class is provided to enable the generation of standard JSON-encoded content and gives you more control on the structure of the JSON output.

**See Also**  


-   [*Apex Developer Guide*: JSON Generator](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-json-jsongenerator.html)

## JSONGenerator Methods

The following are methods for `JSONGenerator`. All are instance methods.

-   **[close()](#close)**  


    Closes the JSON generator.

-   **[getAsString()](#getasstring)**  


    Returns the generated JSON content.

-   **[isClosed()](#isclosed)**  


    Returns `true` if the JSON generator is closed; otherwise, returns `false`.

-   **[writeBlob(blobValue)](#writeblobblobvalue)**  


    Writes the specified `Blob` value as a base64-encoded string.

-   **[writeBlobField(fieldName, blobValue)](#writeblobfieldfieldname-blobvalue)**  


    Writes a field name and value pair using the specified field name and BLOB value.

-   **[writeBoolean(blobValue)](#writebooleanblobvalue)**  


    Writes the specified Boolean value.

-   **[writeBooleanField(fieldName, booleanValue)](#writebooleanfieldfieldname-booleanvalue)**  


    Writes a field name and value pair using the specified field name and Boolean value.

-   **[writeDate(dateValue)](#writedatedatevalue)**  


    Writes the specified date value in the ISO-8601 format.

-   **[writeDateField(fieldName, dateValue)](#writedatefieldfieldname-datevalue)**  


    Writes a field name and value pair using the specified field name and date value. The date value is written in the ISO-8601 format.

-   **[writeDateTime(datetimeValue)](#writedatetimedatetimevalue)**  


    Writes the specified date and time value in the ISO-8601 format.

-   **[writeDateTimeField(fieldName, datetimeValue)](#writedatetimefieldfieldname-datetimevalue)**  


    Writes a field name and value pair using the specified field name and date and time value. The date and time value is written in the ISO-8601 format.

-   **[writeEndArray()](#writeendarray)**  


    Writes the ending marker of a JSON array (']').

-   **[writeEndObject()](#writeendobject)**  


    Writes the ending marker of a JSON object ('}').

-   **[writeFieldName(fieldName)](#writefieldnamefieldname)**  


    Writes a field name.

-   **[writeId(identifier)](#writeididentifier)**  


    Writes the specified ID value.

-   **[writeIdField(fieldName, identifier)](#writeidfieldfieldname-identifier)**  


    Writes a field name and value pair using the specified field name and identifier value.

-   **[writeNull()](#writenull)**  


    Writes the JSON null literal value.

-   **[writeNullField(fieldName)](#writenullfieldfieldname)**  


    Writes a field name and value pair using the specified field name and the JSON null literal value.

-   **[writeNumber(number)](#writenumbernumber)**  


    Writes the specified decimal value.

-   **[writeNumber(number)](#writenumbernumber)**  


    Writes the specified double value.

-   **[writeNumber(number)](#writenumbernumber)**  


    Writes the specified integer value.

-   **[writeNumber(number)](#writenumbernumber)**  


    Writes the specified long value.

-   **[writeNumberField(fieldName, number)](#writenumberfieldfieldname-number)**  


    Writes a field name and value pair using the specified field name and decimal value.

-   **[writeNumberField(fieldName, number)](#writenumberfieldfieldname-number)**  


    Writes a field name and value pair using the specified field name and double value.

-   **[writeNumberField(fieldName, number)](#writenumberfieldfieldname-number)**  


    Writes a field name and value pair using the specified field name and integer value.

-   **[writeNumberField(fieldName, number)](#writenumberfieldfieldname-number)**  


    Writes a field name and value pair using the specified field name and long value.

-   **[writeObject(anyObject)](#writeobjectanyobject)**  


    Writes the specified Apex object in JSON format.

-   **[writeObjectField(fieldName, value)](#writeobjectfieldfieldname-value)**  


    Writes a field name and value pair using the specified field name and Apex object.

-   **[writeStartArray()](#writestartarray)**  


    Writes the starting marker of a JSON array ('[').

-   **[writeStartObject()](#writestartobject)**  


    Writes the starting marker of a JSON object ('{').

-   **[writeString(stringValue)](#writestringstringvalue)**  


    Writes the specified string value.

-   **[writeStringField(fieldName, stringValue)](#writestringfieldfieldname-stringvalue)**  


    Writes a field name and value pair using the specified field name and string value.

-   **[writeTime(timeValue)](#writetimetimevalue)**  


    Writes the specified time value in the ISO-8601 format.

-   **[writeTimeField(fieldName, timeValue)](#writetimefieldfieldname-timevalue)**  


    Writes a field name and value pair using the specified field name and time value in the ISO-8601 format.


### close()

Closes the JSON generator.

#### Signature

`public Void close()`



#### Return Value

Type: Void

#### Usage

No more content can be written after the JSON generator is closed.

### getAsString()

Returns the generated JSON content.

#### Signature

`public String getAsString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

This method closes the JSON generator if it isn't closed already.

### isClosed()

Returns `true` if the JSON generator is closed; otherwise, returns `false`.

#### Signature

`public Boolean isClosed()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

### writeBlob(blobValue)

Writes the specified `Blob` value as a base64-encoded string.

#### Signature

`public Void writeBlob(Blob blobValue)`



#### Parameters

-   **_blobValue_**: Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

#### Return Value

Type: Void

### writeBlobField(fieldName, blobValue)

Writes a field name and value pair using the specified field name and BLOB value.

#### Signature

`public Void writeBlobField(String fieldName, Blob blobValue)`



#### Parameters

-   **_fieldName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_blobValue_**: Type: [Blob](https://developer.salesforce.com/docs/platform/apex-ref/references/blob/apex-methods-system-blob.md#blob-class)

#### Return Value

Type: Void

### writeBoolean(blobValue)

Writes the specified Boolean value.

#### Signature

`public Void writeBoolean(Boolean blobValue)`



#### Parameters

-   **_blobValue_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Return Value

Type: Void

### writeBooleanField(fieldName, booleanValue)

Writes a field name and value pair using the specified field name and Boolean value.

#### Signature

`public Void writeBooleanField(String fieldName, Boolean booleanValue)`



#### Parameters

-   **_fieldName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_booleanValue_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Return Value

Type: Void

### writeDate(dateValue)

Writes the specified date value in the ISO-8601 format.

#### Signature

`public Void writeDate(Date dateValue)`



#### Parameters

-   **_dateValue_**: Type: [Date](https://developer.salesforce.com/docs/platform/apex-ref/references/date/apex-methods-system-date.md#date-class)

#### Return Value

Type: Void

### writeDateField(fieldName, dateValue)

Writes a field name and value pair using the specified field name and date value. The date value is written in the ISO-8601 format.

#### Signature

`public Void writeDateField(String fieldName, Date dateValue)`



#### Parameters

-   **_fieldName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_dateValue_**: Type: [Date](https://developer.salesforce.com/docs/platform/apex-ref/references/date/apex-methods-system-date.md#date-class)

#### Return Value

Type: Void

### writeDateTime(datetimeValue)

Writes the specified date and time value in the ISO-8601 format.

#### Signature

`public Void writeDateTime(Datetime datetimeValue)`



#### Parameters

-   **_datetimeValue_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/references/datetime/apex-methods-system-datetime.md#datetime-class)

#### Return Value

Type: Void

### writeDateTimeField(fieldName, datetimeValue)

Writes a field name and value pair using the specified field name and date and time value. The date and time value is written in the ISO-8601 format.

#### Signature

`public Void writeDateTimeField(String fieldName, Datetime datetimeValue)`



#### Parameters

-   **_fieldName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_datetimeValue_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/references/datetime/apex-methods-system-datetime.md#datetime-class)

#### Return Value

Type: Void

### writeEndArray()

Writes the ending marker of a JSON array (']').

#### Signature

`public Void writeEndArray()`



#### Return Value

Type: Void

### writeEndObject()

Writes the ending marker of a JSON object ('}').

#### Signature

`public Void writeEndObject()`



#### Return Value

Type: Void

### writeFieldName(fieldName)

Writes a field name.

#### Signature

`public Void writeFieldName(String fieldName)`



#### Parameters

-   **_fieldName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### writeId(identifier)

Writes the specified ID value.

#### Signature

`public Void writeId(ID identifier)`



#### Parameters

-   **_identifier_**: Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)

#### Return Value

Type: Void

### writeIdField(fieldName, identifier)

Writes a field name and value pair using the specified field name and identifier value.

#### Signature

`public Void writeIdField(String fieldName, Id identifier)`



#### Parameters

-   **_fieldName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_identifier_**: Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)

#### Return Value

Type: Void

### writeNull()

Writes the JSON null literal value.

#### Signature

`public Void writeNull()`



#### Return Value

Type: Void

### writeNullField(fieldName)

Writes a field name and value pair using the specified field name and the JSON null literal value.

#### Signature

`public Void writeNullField(String fieldName)`



#### Parameters

-   **_fieldName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### writeNumber(number)

Writes the specified decimal value.

#### Signature

`public Void writeNumber(Decimal number)`



#### Parameters

-   **_number_**: Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

#### Return Value

Type: Void

### writeNumber(number)

Writes the specified double value.

#### Signature

`public Void writeNumber(Double number)`



#### Parameters

-   **_number_**: Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

#### Return Value

Type: Void

### writeNumber(number)

Writes the specified integer value.

#### Signature

`public Void writeNumber(Integer number)`



#### Parameters

-   **_number_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Return Value

Type: Void

### writeNumber(number)

Writes the specified long value.

#### Signature

`public Void writeNumber(Long number)`



#### Parameters

-   **_number_**: Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

#### Return Value

Type: Void

### writeNumberField(fieldName, number)

Writes a field name and value pair using the specified field name and decimal value.

#### Signature

`public Void writeNumberField(String fieldName, Decimal number)`



#### Parameters

-   **_fieldName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_number_**: Type: [Decimal](https://developer.salesforce.com/docs/platform/apex-ref/references/decimal/apex-methods-system-decimal.md#decimal-class)

#### Return Value

Type: Void

### writeNumberField(fieldName, number)

Writes a field name and value pair using the specified field name and double value.

#### Signature

`public Void writeNumberField(String fieldName, Double number)`



#### Parameters

-   **_fieldName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_number_**: Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/references/double/apex-methods-system-double.md#double-class)

#### Return Value

Type: Void

### writeNumberField(fieldName, number)

Writes a field name and value pair using the specified field name and integer value.

#### Signature

`public Void writeNumberField(String fieldName, Integer number)`



#### Parameters

-   **_fieldName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_number_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Return Value

Type: Void

### writeNumberField(fieldName, number)

Writes a field name and value pair using the specified field name and long value.

#### Signature

`public Void writeNumberField(String fieldName, Long number)`



#### Parameters

-   **_fieldName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_number_**: Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

#### Return Value

Type: Void

### writeObject(anyObject)

Writes the specified Apex object in JSON format.

#### Signature

`public Void writeObject(Object anyObject)`



#### Parameters

-   **_anyObject_**: Type: Object

#### Return Value

Type: Void

### writeObjectField(fieldName, value)

Writes a field name and value pair using the specified field name and Apex object.

#### Signature

`public Void writeObjectField(String fieldName, Object value)`



#### Parameters

-   **_fieldName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_value_**: Type: Object

#### Return Value

Type: Void

### writeStartArray()

Writes the starting marker of a JSON array ('[').

#### Signature

`public Void writeStartArray()`



#### Return Value

Type: Void

### writeStartObject()

Writes the starting marker of a JSON object ('{').

#### Signature

`public Void writeStartObject()`



#### Return Value

Type: Void

### writeString(stringValue)

Writes the specified string value.

#### Signature

`public Void writeString(String stringValue)`



#### Parameters

-   **_stringValue_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### writeStringField(fieldName, stringValue)

Writes a field name and value pair using the specified field name and string value.

#### Signature

`public Void writeStringField(String fieldName, String stringValue)`



#### Parameters

-   **_fieldName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_stringValue_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### writeTime(timeValue)

Writes the specified time value in the ISO-8601 format.

#### Signature

`public Void writeTime(Time timeValue)`



#### Parameters

-   **_timeValue_**: Type: [Time](https://developer.salesforce.com/docs/platform/apex-ref/references/time/apex-methods-system-time.md#time-class)

#### Return Value

Type: Void

### writeTimeField(fieldName, timeValue)

Writes a field name and value pair using the specified field name and time value in the ISO-8601 format.

#### Signature

`public Void writeTimeField(String fieldName, Time timeValue)`



#### Parameters

-   **_fieldName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_timeValue_**: Type: [Time](https://developer.salesforce.com/docs/platform/apex-ref/references/time/apex-methods-system-time.md#time-class)

#### Return Value

Type: Void

