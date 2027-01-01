---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1063df7ad0e657df41795bba5723604b6a40286984c6f4faf41dfb2f4e747f7f
title: ConnectApi.TaxDetailsResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_tax_details_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_tax_details_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 594e7b18097617a8d2faea9289382c9d39c287a218610743f18d44bdf263fd57
description: Tax details for each line item in a tax line item output.
---
# ConnectApi.TaxDetailsResponse

Tax details for each line item in a tax line item output.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| exemptAmount | Double | Amount of the line item that is exempt from taxation. | 55.0 |
| exemptReason | String | The reason that any tax exemption applied to the line item. | 55.0 |
| imposition | [ConnectApi.​TaxImposition​Response](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_tax_imposition_output.htm "Tax imposition output representation.") | The business justification for applying tax to a line item. | 55.0 |
| jurisdiction | [ConnectApi.​TaxJurisdiction​Response](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_tax_jurisdiction_output.htm "Represents the address or jurisdiction of the primary business used for calculating tax.") | Business address used to calculate the tax rate for the line item. | 55.0 |
| rate | Double | Tax rate for the line item. | 55.0 |
| tax | Double | Total amount of tax on the line item. | 55.0 |
| taxId | String | ID for the type of tax applied to the line item. | 55.0 |
| taxableAmount | Double | Amount of line item that can be taxed. | 55.0 |