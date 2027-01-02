---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba500bd1bc736341f885b00e80c5396013e19ebb7e49680838508402b4fd2889
title: Queries and the Partner WSDL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/partner/sforce-api-partner-queries.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-partner-queries.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02cb9623509037eafc50b1ddc1c7149b3cb82540717ff1bbdd4ef958351ff9a2
products:
  - Salesforce Platform
---

# Queries and the Partner WSDL

When using the `query()` call with the partner WSDL, consider the following guidelines:

- The queryString parameter is case-insensitive. The API will accept field names in the _fieldList_ using any combination of uppercase and lowercase letters. However, in the [QueryResult](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-query-queryresult.md), the case of field names (both predefined and custom fields) will match exactly the value in the `name` field of the Field type in the [DescribeSObjectResult](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describesobjects-describesobjectresult.md). It is recommended that you use the proper case when specifying fields in the _fieldList_.
- For the partner WSDL, the ordering of fields in the [QueryResult](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-query-queryresult.md) is determined by the field order in the _fieldList_, not the field order in the WSDL file.
- The _fieldList_ cannot contain duplicate field names. For example:

  - Invalid (returns an error): `"SELECT Firstname, Lastname, Firstname FROM User"`
  - Valid: `"SELECT Firstname, Lastname FROM User"`

- The [QueryResult](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-query-queryresult.md) always contains all of the fields specified in the _fieldList_, even if some of the fields contain no data (`null`). Although SOAP allows you to omit fields that contain no values in the result set, the API always returns an array containing all fields.

When using the `query()` call or `retrieve()` call with the partner WSDL, consider the following guideline:

- A query that includes ID will return the ID field twice in the SOAP XML response data. Similarly, a query that does not include ID will return a single null ID field in the SOAP XML response data. For example, a query for `SELECT ID, FirstName, LastName FROM Contact` might return a SOAP XML response with records like:

  ```nolang
  <records xsi:type="sf:sObject" xmlns="urn:partner.soap.sforce.com">
      <sf:type>Contact</sf:type>
      <sf:Id>0038000000FrjoBQRW</sf:Id>
      <sf:Id>0038000000FrjoBQRW</sf:Id>
      <sf:FirstName>John</sf:FirstName>
      <sf:LastName>Smith</sf:LastName>
  </records>
  ```

  This is expected behavior and something to be aware of if you are accessing the full SOAP XML response data and not using WSC to access the web service response.
