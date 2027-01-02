---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 170a35f2c9463e8770ad53c0234ed6b58b3e55b92edffaad530b72ab174c188f
title: HomeVisitPatientQuoteDetails Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-healthcloudext/homehealth/apex-healthcloudext-home-visit-patient-quote-details.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-healthcloudext-home-visit-patient-quote-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1d0b6312ec5555f9b590dedf614a0bf95d63236b994b32db19874b501089cad
products:
  - Health
---

# HomeVisitPatientQuoteDetails Class

Represents the home visit details for storing quote related data. This class is used in the Additional Quotes flow in Budget screen and Agent Quote review flow in Agentforce.

## Namespace

[healthcloudext](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-healthcloudext.md)

- **[createdDate](#createddate)**


    The quote created date.

- **[careResourceTerritoryId](#careresourceterritoryid)**


    The ID of the service territory.

- **[isTravelInventoryIncluded](#istravelinventoryincluded)**


    Indicates if the product is travel inventory record type.

- **[locationId](#locationid)**


    The ID of the location.

- **[operatingHoursId](#operatinghoursid)**


    The ID of the operating hour.

- **[opportunityId](#opportunityid)**


    The ID of the opportunity.

- **[priceBookId](#pricebookid)**


    The ID of the price book.

- **[productNames](#productnames)**


    The list of product names in the quote.

- **[productIdList](#productidlist)**


    The list of product IDs in the quote.

- **[quoteEndDate](#quoteenddate)**


    The quote end date.

- **[quoteEndTime](#quoteendtime)**


    The quote end time.

- **[quoteId](#quoteid)**


    The ID of the patient's quote details.

- **[quoteName](#quotename)**


    The name of the quote.

- **[quotePrice](#quoteprice)**


    The price of the quote.

- **[quoteStartDate](#quotestartdate)**


    The quote start date.

- **[quoteStartTime](#quotestarttime)**


    The quote start time.

- **[schedulingPreference](#schedulingpreference)**


    The selected time slot of the operating hour.

- **[sourceType](#sourcetype)**


    The source reference type, for example, Opportunity.

- **[unitCount](#unitcount)**


    The count of the visit.

- **[unitPrice](#unitprice)**


    The price of the benefit.

- **[visitRecurrencePattern](#visitrecurrencepattern)**


    The scheduling pattern for the recurring visit.

- **[visitType](#visittype)**


    The Start Of Care or Recurring visit type.

## `createdDate`

The quote created date.

### Signature

`global Date createdDate {get; set;}`


### Property Value

Type: [Date](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm)

## `careResourceTerritoryId`

The ID of the service territory.

### Signature

`global String careResourceTerritoryId {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `isTravelInventoryIncluded`

Indicates if the product is travel inventory record type.

### Signature

`global Boolean isTravelInventoryIncluded {get; set;}`


### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm)

## `locationId`

The ID of the location.

### Signature

`global String locationId {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `operatingHoursId`

The ID of the operating hour.

### Signature

`global String operatingHoursId {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `opportunityId`

The ID of the opportunity.

### Signature

`global String opportunityId {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `priceBookId`

The ID of the price book.

### Signature

`global String priceBookId {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `productNames`

The list of product names in the quote.

### Signature

`global List<String> productNames {get; set;}`


### Property Value

Type: [List\<String>](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)

## `productIdList`

The list of product IDs in the quote.

### Signature

`global List<String> productIdList {get; set;}`


### Property Value

Type: [List\<String>](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)

## `quoteEndDate`

The quote end date.

### Signature

`global String quoteEndDate {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `quoteEndTime`

The quote end time.

### Signature

`global Time quoteEndTime {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_time.htm)

## `quoteId`

The ID of the patient's quote details.

### Signature

`global String quoteId {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `quoteName`

The name of the quote.

### Signature

`global String quoteName {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `quotePrice`

The price of the quote.

### Signature

`global Decimal quotePrice {get; set;}`


### Property Value

Type: [Decimal](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_decimal.htm)

## `quoteStartDate`

The quote start date.

### Signature

`global String quoteStartDate {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `quoteStartTime`

The quote start time.

### Signature

`global Time quoteStartTime {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_time.htm)

## `schedulingPreference`

The selected time slot of the operating hour.

### Signature

`global String schedulingPreference {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `sourceType`

The source reference type, for example, Opportunity.

### Signature

`global String sourceType {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `unitCount`

The count of the visit.

### Signature

`global Decimal unitCount {get; set;}`


### Property Value

Type: [Decimal](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_decimal.htm)

## `unitPrice`

The price of the benefit.

### Signature

`global Decimal unitPrice {get; set;}`


### Property Value

Type: [Decimal](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_decimal.htm)

## `visitRecurrencePattern`

The scheduling pattern for the recurring visit.

### Signature

`global String visitRecurrencePattern {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

## `visitType`

The Start Of Care or Recurring visit type.

### Signature

`global String visitType {get; set;}`


### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
