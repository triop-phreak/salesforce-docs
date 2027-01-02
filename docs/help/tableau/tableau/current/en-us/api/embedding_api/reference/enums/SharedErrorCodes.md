---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 855c763fdab39283677fce286e56465ff4601611fe7b14aea8886be3d69e9109
title: SharedErrorCodes | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/enums/SharedErrorCodes.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/SharedErrorCodes.html
source_site: help.tableau.com
content_type: documentation
content_hash: 9aff3abc9f3661b4d39ec8f643dff01835434507a98f96b2b5b1d082c8f64d1d
description: Documentation for Tableau Embedding API
---
- SharedErrorCodes

# Enumeration SharedErrorCodes

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:1

##### Index

### Enumeration Members

[ApiExecutionError](#apiexecutionerror) [CrosstabCreationError](#crosstabcreationerror) [DataCreationError](#datacreationerror) [ImplementationError](#implementationerror) [InternalError](#internalerror) [InvalidAggregationFieldName](#invalidaggregationfieldname) [InvalidFilterFieldName](#invalidfilterfieldname) [InvalidFilterFieldValue](#invalidfilterfieldvalue) [InvalidParameter](#invalidparameter) [InvalidSelectionDate](#invalidselectiondate) [InvalidSelectionFieldName](#invalidselectionfieldname) [InvalidSelectionSheet](#invalidselectionsheet) [InvalidSelectionValue](#invalidselectionvalue) [NotActiveSheet](#notactivesheet) [PDFCreationError](#pdfcreationerror) [PowerPointCreationError](#powerpointcreationerror) [ServerError](#servererror) [Timeout](#timeout)

## Enumeration Members

### ApiExecutionError[](#apiexecutionerror)

ApiExecutionError: "api-execution-error"

Can occur when two incompatible calls are triggered together.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:66

### CrosstabCreationError[](#crosstabcreationerror)

CrosstabCreationError: "crosstab-creation-error"

A CSV or Excel file failed to be created in Viz.exportCrosstabAsync().

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:5

### DataCreationError[](#datacreationerror)

DataCreationError: "data-creation-error"

A CSV file failed to be created in Viz.exportDataAsync().

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:9

### ImplementationError[](#implementationerror)

ImplementationError: "wrong-implementation"

Property or Function is not supported within the Tableau API.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:62

### InternalError[](#internalerror)

InternalError: "internal-error"

An error occurred within the Tableau API. Contact Tableau Support.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:42

### InvalidAggregationFieldName[](#invalidaggregationfieldname)

InvalidAggregationFieldName: "invalid-aggregation-field-name"

An invalid aggregation was specified for the filter, such as setting a range filter to "SUM(Sales)" instead of "Sales".

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:14

### InvalidFilterFieldName[](#invalidfilterfieldname)

InvalidFilterFieldName: "invalid-filter-name"

A filter operation was attempted on a field that does not exist in the data source.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:18

### InvalidFilterFieldValue[](#invalidfilterfieldvalue)

InvalidFilterFieldValue: "invalid-filter-fieldValue"

A filter operation was attempted using a value that is the wrong data type or format.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:22

### InvalidParameter[](#invalidparameter)

InvalidParameter: "invalid-parameter"

A parameter is not the correct data type or format. The name of the parameter is specified in the Error.message field.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:46

### InvalidSelectionDate[](#invalidselectiondate)

InvalidSelectionDate: "invalid-selection-date"

An invalid date value was specified in a Sheet.selectMarksAsync() call for a date field.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:26

### InvalidSelectionFieldName[](#invalidselectionfieldname)

InvalidSelectionFieldName: "invalid-selection-fieldName"

A field was specified in a Sheet.selectMarksAsync() call that does not exist in the data source.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:30

### InvalidSelectionSheet[](#invalidselectionsheet)

InvalidSelectionSheet: "invalid-selection-sheet"

A parameter did not include a valid sheet selection for exporting.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:38

### InvalidSelectionValue[](#invalidselectionvalue)

InvalidSelectionValue: "invalid-selection-value"

An invalid value was specified in a Sheet.selectMarksAsync() call.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:34

### NotActiveSheet[](#notactivesheet)

NotActiveSheet: "not-active-sheet"

An operation was attempted on a sheet that is not active or embedded within the active dashboard.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:58

### PDFCreationError[](#pdfcreationerror)

PDFCreationError: "pdf-creation-error"

A PDF file failed to be created in Viz.exportPDFAsync().

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:50

### PowerPointCreationError[](#powerpointcreationerror)

PowerPointCreationError: "powerpoint-creation-error"

A PowerPoint file failed to be created in Viz.exportPowerPointAsync().

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:54

### ServerError[](#servererror)

ServerError: "server-error"

A general-purpose server error occurred. Details are contained in the Error object.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:70

### Timeout[](#timeout)

Timeout: "timeout"

Can occur when an api call times out.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Enums.ts:74

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Enumeration Members

[ApiExecutionError](#apiexecutionerror)[CrosstabCreationError](#crosstabcreationerror)[DataCreationError](#datacreationerror)[ImplementationError](#implementationerror)[InternalError](#internalerror)[InvalidAggregationFieldName](#invalidaggregationfieldname)[InvalidFilterFieldName](#invalidfilterfieldname)[InvalidFilterFieldValue](#invalidfilterfieldvalue)[InvalidParameter](#invalidparameter)[InvalidSelectionDate](#invalidselectiondate)[InvalidSelectionFieldName](#invalidselectionfieldname)[InvalidSelectionSheet](#invalidselectionsheet)[InvalidSelectionValue](#invalidselectionvalue)[NotActiveSheet](#notactivesheet)[PDFCreationError](#pdfcreationerror)[PowerPointCreationError](#powerpointcreationerror)[ServerError](#servererror)[Timeout](#timeout)