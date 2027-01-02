---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c37e0101611a38bfc08206ee6edcb30ce88ba55bff246b803f63c8e9eb8fc9b8
title: IncludeDataValuesOption | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/enums/IncludeDataValuesOption.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/enums/IncludeDataValuesOption.html
source_site: help.tableau.com
content_type: documentation
content_hash: 7d7be7ce82ab592644828a2a50066e7e4552e302190c314117b2e449740a6dc8
description: Documentation for Tableau Embedding API
---
- IncludeDataValuesOption

# Enumeration IncludeDataValuesOption

Enum that serves as a filter on the DataValues returned from `getSummaryDataReaderAsync`, `getUnderlyingTableDataReaderAsync` and `getLogicalTableDataReaderAsync`. This is an optimization of returned data values only. Tableau versions prior to 2021.2 will pass the data across and populate the DataValue properties. Please note that all properties not requested will be `undefined` in the DataValue results.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Namespaces/Tableau.ts:262

##### Index

### Enumeration Members

[AllValues](#allvalues) [OnlyFormattedValues](#onlyformattedvalues) [OnlyNativeValues](#onlynativevalues)

## Enumeration Members

### AllValues[](#allvalues)

AllValues: "all-values"

DataValues will include all properties.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Namespaces/Tableau.ts:264

### OnlyFormattedValues[](#onlyformattedvalues)

OnlyFormattedValues: "only-formatted-values"

DataValues will only include formattedValue properties.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Namespaces/Tableau.ts:270

### OnlyNativeValues[](#onlynativevalues)

OnlyNativeValues: "only-native-values"

DataValues will only include value and nativeValue properties.

- Defined in packages/api-external-contract-js/src/ExternalContract/Shared/Namespaces/Tableau.ts:267

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Enumeration Members

[AllValues](#allvalues)[OnlyFormattedValues](#onlyformattedvalues)[OnlyNativeValues](#onlynativevalues)