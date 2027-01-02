---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cee52d534f0ced0229b16d0cda00d58f97901f8b6d500bf0a8233f3322f10ba
title: "Step 2: Generate or Obtain the Web Service WSDL"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/quickstart/sforce-api-quickstart-steps-generate-wsdl.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-quickstart-steps-generate-wsdl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2243b36d7ff938b8cd5e11b53fe2f51c17b64801847f077ef1527e7eb9db2b6d
products:
  - Salesforce Platform
---

# Step 2: Generate or Obtain the Web Service WSDL

To access the Lightning Platform Web service, you need a Web Service Description Language (WSDL) file. The WSDL file defines the Web service that is available to you.

Your development platform uses this WSDL to generate an API to access the Lightning Platform Web service it defines. You can either obtain the WSDL file from your organization’s Salesforce administrator or you can generate it yourself if you have access to the WSDL download page in the Salesforce user interface. You can navigate to the most recent WSDL for your organization from Setup by entering `API` in the Quick Find box, then selecting **API**.

For more information about WSDL, see [http://www.w3.org/TR/wsdl](http://www.w3.org/TR/wsdl).

## Generating the WSDL File for Your Organization

Any user with the Modify All Data permission can download the Web Services Description Language (WSDL) file to integrate and extend Salesforce using the API. (The System Administrator profile has this permission.)

The WSDL file is dynamically generated based on which type of WSDL file (enterprise or partner) you download. The generated WSDL defines all of the API calls, objects (including standard and custom objects), and fields that are available for API access for your organization.

To generate the WSDL file for your organization:

1.  Log in to your Enterprise, Unlimited, Performance, or Developer Edition Salesforce account. You must log in as an administrator or as a user who has the “Modify All Data” permission. Logins are checked to ensure they are from a known IP address. For more information, see [Security and the API](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_concepts_security.htm).
2.  From Setup, enter `API` in the Quick Find box, then select **API** to display the WSDL download page.
3.  Download the [appropriate WSDL](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-quickstart-intro.md#choosing-a-wsdl): see [Download API WSDL and Client Certificates](https://help.salesforce.com/s/articleView?id=platform.dev_wsdl.htm#dev_wsdl/options_download_wsdl&type=5).
