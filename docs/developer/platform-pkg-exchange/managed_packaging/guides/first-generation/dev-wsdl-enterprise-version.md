---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10b0e9d45f4fce9c4482ce7e00f07188f4b45f68a165cd0a705a1e1c32f1ac00
title: Generate an Enterprise WSDL with Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/dev-wsdl-enterprise-version.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/dev-wsdl-enterprise-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c000135ff5975f055490bdd113a79a0731290dc4396b87f6f11cd67a58174d75
products:
  - AppExchange
---

# Generate an Enterprise WSDL with Managed Packages

If you’re downloading an enterprise WSDL and you have first-generation managed packages installed in your org, you must take an extra step to select the version of each installed package to include in the generated WSDL.

| Availability                                                                              |
| ----------------------------------------------------------------------------------------- |
| Available in: Salesforce Classic                                                          |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer**, Editions |

| User Permissions Needed |                       |
| ----------------------- | --------------------- |
| To download a WSDL:     | Customize Application |

The enterprise WSDL is strongly typed, which means that it contains objects and fields with specific data types, such as `int` and `string`.

A package version is a number that identifies the set of components uploaded in a package. The version number has the format _majorNumber.minorNumber.patchNumber_ (for example, 2.1.3). The major and minor numbers increase to a chosen value during every major release. The _patchNumber_ is generated and updated only for a patch release. Publishers can use package versions to evolve the components in their managed packages gracefully by releasing subsequent package versions without breaking existing customer integrations using the package. A subscriber can select a package version for each installed managed package to allow their API client to continue to function with specific, known behavior even when they install subsequent versions of a package. Each package version can have variations in the composition of its objects and fields, so you must select a specific version when you generate the strongly typed WSDL.

**note:** This is only available to first-generation managed packages.

To download an enterprise WSDL when you have managed packages installed:

1.  From Setup, enter `API` in the Quick Find box, then select **API**.

2.  Click **Generate Enterprise WSDL**.

3.  Select the Package Version for each of your installed managed packages. If you’re unsure which package version to select, you should leave the default, which is the latest package version.

4.  Click **Generate**.

5.  Use the **File** menu in your browser to save the WSDL to your computer.

6.  On your computer, import the local copy of the WSDL document into your development environment.

## Next Steps

Note the following in your generated enterprise WSDL:

- Each of your managed package version selections is included in a comment at the top of the WSDL.
- The generated WSDL contains the objects and fields in your organization, including those available in the selected versions of each installed package. If a field or object is added in a later package version, you must generate the enterprise WSDL with that package version to work with the object or field in your API integration.
- The SOAP endpoint at the end of the WSDL contains a URL with a format of `_serverName_/services/Soap/c/_api_version/ID_` where _api_version_ is the version of the API, such as 52.0, and _ID_ encodes your package version selections when you communicate with Salesforce.

You can also select the default package versions for the enterprise WSDL without downloading a WSDL from the API page in Setup. Default package versions for API calls provide fallback settings if package versions aren’t provided by an API call. Many API clients don’t include package version information, so the default settings maintain existing behavior for these clients.
