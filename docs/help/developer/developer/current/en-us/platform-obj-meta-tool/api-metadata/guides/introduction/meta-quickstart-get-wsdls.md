---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae2eeb28f659e9edec8fc1426e399c72fe5333b12c5c5be2142d50db5be392fe
title: "Step 1: Generate or Obtain the Web Service WSDLs for Your Organization"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-quickstart-get-wsdls.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-quickstart-get-wsdls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 917d28caa7ebbae7a1a878264c998187300dee224d0cb5b3cd522a176153c35e
products:
  - Salesforce Platform
---

# Step 1: Generate or Obtain the Web Service WSDLs for Your Organization

To access Metadata API calls, you need a Web Service Description Language (WSDL) file. The WSDL file defines the Web service that is available to you. Your development platform uses this WSDL to generate stub code to access the Web service it defines. You can obtain the WSDL file from your organization’s Salesforce administrator, or if you have access to the WSDL download page in the Salesforce user interface, you can generate it yourself. For more information about WSDL, see [`http://www.w3.org/TR/wsdl`](http://www.w3.org/TR/wsdl).

Before you can access Metadata API calls, you must authenticate to use the Web service using the `login()` call, which is defined in the enterprise WSDL and the partner WSDL. Therefore, you must also obtain one of these WSDLs.

Any user with the Modify Metadata Through Metadata API Functions or Modify All Data permission can download the WSDL file to integrate and extend the Salesforce platform.

**note:** If a user requires access to metadata but not to data, enable the [Modify Metadata Through Metadata API Functions](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-metadata-perm.md) permission. Otherwise, enable the Modify All Data permission.

The sample code in [Step 3: Walk Through the Java Sample Code](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-quickstart-java-sample.md) uses the enterprise WSDL, though the partner WSDL works equally well.

To generate the metadata and enterprise WSDL files for your organization:

1.  Log in to your Salesforce account. You must log in as an administrator or as a user who has the “Modify All Data” permission.
2.  From Setup, enter `API` in the `Quick Find` box, then select **API**.
3.  Click **Generate Metadata WSDL**, and save the XML WSDL file to your file system.
4.  Click **Generate Enterprise WSDL**, and save the XML WSDL file to your file system.
