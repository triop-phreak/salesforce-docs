---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 668200c2c025201c9fbacfacccdd777cf311f986afc37f52e7f6c9642639a53d
title: Geolocation Compound Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/guides/field-info/compound-fields-geolocation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/guide/compound-fields-geolocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c57a5dd1b5ed2b65531c71cfa935918439e100a822fc8f3298f7bcf2b588a6d
products:
  - Salesforce Platform
---

# Geolocation Compound Field

Geolocation fields are accessible in the SOAP and REST APIs as a `Location`—a structured compound data type—or as individual latitude and longitude elements.

In API versions 26.0 and later, geolocation fields are available in the SOAP and REST APIs as a compound field of type `Location`. This structured data type contains the following fields.

- `latitude`
- `longitude`

**note:** SOAP calls that use API versions earlier than 30.0 return geolocation compound values as strings. See “Returned Geolocation Data Types” later in this topic.

Geolocation fields are provided on many standard objects, such as Account, Contact, Quote, and User, as part of their address field or fields. Geolocation fields can also be added as custom fields to standard or custom objects.

**note:** - A geolocation compound field is read-only, although its `latitude` and `longitude` subfields are editable. You can only access compound fields using the SOAP or REST API. For more information about working with compound fields and their subfields, see [Compound Field Considerations and Limitations](https://developer.salesforce.com/docs/platform/object-reference/guide/compound-fields-limitations.md).
- Although geolocation fields appear as a single field in the user interface, custom geolocation fields count as _three_ custom fields towards your organization’s limits: one for latitude, one for longitude, and one for internal use.

## Retrieving Compound Geolocation Fields

Using compound fields can simplify code that works with geolocations, especially for SOQL queries. SOQL `SELECT` clauses can reference geolocations directly, instead of the individual component fields.



```soql
SELECT location__c
FROM Warehouse__c
```

To write code that’s compatible with API versions earlier than 26.0 and with API versions 26.0 and later, use the individual latitude and longitude fields.



```soql
SELECT location__latitude__s, location__longitude__s
FROM Warehouse__c
```

## Returned Geolocation Data Types

A compound geolocation field value is returned as the structured data type `Location`. Code that works with compound geolocation fields must reference the individual components of the returned value. See the sample code in [Address Compound Fields](https://developer.salesforce.com/docs/platform/object-reference/guide/compound-fields-address.md#retrieve-a-standard-address-compound-field-with-the-soap-api).

In API versions earlier than 30.0, SOAP calls return compound geolocation field values as strings, instead of as a structured data type, for backward compatibility. If you plan to display your latitude and longitude values or pass them to a service that expects strings, use the values that are returned. If you plan to use the values in mathematical calculations or pass them to a map service that expects numbers, cast the results to numbers.

The string value format is:



```nolang
API location: [latitudeValue longitudeValue]
```

An example of a regular expression to parse out the latitude and longitude values is:



```nolang
API location: \[([-+]?\d{1,2}([.]\d+)?) ([-+]?\d{1,3}([.]\d+)?)]
```

The first capture is the latitude, and the third is the longitude.
