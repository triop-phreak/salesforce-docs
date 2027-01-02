---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c08fb3faed9032b52141f156817eb05b96cbf28c03a45e2e7da771fb5ac5d37
title: Using the Partner WSDL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/partner/sforce-api-partner.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-partner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc491792bc748ce26bbe4435fbe59026d5df43034214ce89fb3223964f50f328
products:
  - Salesforce Platform
---

# Using the Partner WSDL

The API provides two WSDLs to choose from:

- **Enterprise Web Services WSDL**—Used by enterprise developers to build client applications for a single Salesforce organization. The enterprise WSDL is strongly typed, which means that it contains objects and fields with specific data types, such as `int` and `string`. Customers who use the enterprise WSDL document must download and re-consume it when changes are made to the custom objects or fields in their org or when they want to use a different version of the API. To access the current WSDL for your organization, log in to your Salesforce organization and from Setup, enter `API` in the `Quick Find` box. Then, on the API page, select **Generate Enterprise WSDL**.
- **Partner Web Services WSDL**—Used for client applications that are metadata-driven and dynamic in nature. It is particularly—but not exclusively—useful to Salesforce partners who are building client applications for multiple organizations. As a loosely typed representation of the Salesforce data model that works with name-value pairs of field names and values instead of specific data types, it can be used to access data within any organization. This WSDL is most appropriate for developers of clients that can issue a query call to get information about an object before the client acts on the object. The partner WSDL document needs to be downloaded and consumed only once per version of the API. To access the current WSDL for your organization, log in to your Salesforce organization and from Setup, enter `API` in the `Quick Find` box. Then, on the API page, select **Generate Partner WSDL**.

In general, the enterprise WSDL is more straightforward to use, while the partner WSDL is more flexible and dynamically adaptable to different organizations, allowing you to write a single application that can be used for multiple users and multiple organizations.

## High Precision Versions

If you require higher precision than the regular WSDLs provide, ask your account team about the “High Precision API” feature. When this feature is enabled, the WSDLs that you download (both Enterprise and Partner) use higher precision data types. For example, this feature is useful if your organization uses complex numerical formulas that are prone to rounding errors.

**note:** This feature is a limited pilot and is not currently a generally available feature.

If you have been using the regular version of the WSDL and change to the high precision version, perform the following checks:

1.  Download the new WSDL.
2.  Regenerate the stub code. (See [Setting Up Your Java Developer Environment](https://developer.salesforce.com/docs/atlas.en-us.salesforce_developer_environment_tipsheet.meta/salesforce_developer_environment_tipsheet/salesforce_developer_environment_overview.htm).)
3.  Verify that the type of variables used to store numeric values in your code can accommodate the new types.

4.  [Obtaining the Partner WSDL File](https://developer.salesforce.com/docs/platform/api/guide/obtaining-the-partner-wsdl-file.md)

5.  [Calls and the Partner WSDL](https://developer.salesforce.com/docs/platform/api/guide/calls-and-the-partner-wsdl.md)

6.  [Objects, Fields, and Field Data and the Partner WSDL](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-partner-objects.md)


    The enterprise WSDL file defines all the specific objects (such as Account and Contact) in a Salesforce org. In contrast, the partner WSDL file defines a single, generic object (sObject) that represents all the objects. For a particular object, its type is defined in the `name` field in the returned DescribeSObjectResult.

4.  [Queries and the Partner WSDL](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-partner-queries.md)

5.  [Namespaces in the Partner WSDL](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-partner-namespaces.md)

6.  [Package Versions and the Partner WSDL](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-partner-version-settings.md)


    The partner WSDL is loosely typed. This makes it more flexible for partners who want to integrate with multiple organizations. Default package versions for API calls provide fallback settings if package versions are not provided by an API call.

7.  [User Interface Themes](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-partner-themes.md)


    Back in the Winter ’06 release, Salesforce started supporting multiple user interface themes, allowing you to use different sets of icons and colors for the user interface. But these user interface themes do not apply when your org is using Lightning Experience.

8.  [Examples Using the Partner WSDL](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-partner-examples.md)
