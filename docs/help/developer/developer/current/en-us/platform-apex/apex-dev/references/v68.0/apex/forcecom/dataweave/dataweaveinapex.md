---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3aaa920579567a93ded59357cb6d437391559f03078e93a0969d536d37fb681a
title: DataWeave in Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/dataweave/dataweaveinapex.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/dataweaveinapex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a1c9979e1e65a5f56a6538c6e8bb46678fb8982a4f85de7ada64e67d1545f27
products:
  - Salesforce Platform
---

# DataWeave in Apex

DataWeave in Apex uses the Mulesoft DataWeave library to read and parse data from one format, transform it, and export it in a different format. You can create DataWeave scripts as metadata and invoke them directly from Apex. Like Apex, DataWeave scripts are run within Salesforce application servers, enforcing the same heap and CPU limits on the executing code.

Enterprise applications often require transformation of data between formats such as CSV, JSON, XML, and Apex objects. DataWeave in Apex complements native Apex support for JSON and XML processing, and makes data transformation easier to code, more scalable, and efficient. Apex developers can focus more on solving business problems and less on addressing the specifics of file formats.

DataWeave is the MuleSoft expression language for accessing, parsing, and transforming data that travels through a Mule application. For detailed information, see [ DataWeave Overview](https://docs.mulesoft.com/mule-runtime/4.3/dataweave).

**note:** You don’t have to be a MuleSoft customer or have any specific Salesforce license to use DataWeave in Apex.

The following are some use-cases for DataWeave in Apex.

- Serializing Apex objects with custom date formats
- Serializing and deserializing JSON with Apex reserved keywords
- Performing custom transformations like removing or adding namespaces or removing `__c` suffixes
- Parsing and transforming RFC 4180-compliant CSV (Comma-Separated Values) data

You can create a listview for DataWeave resources in your org and view deployed DataWeave scripts within your namespace. From Setup, in the Quick Find box, enter `DataWeave`, and then select **DataWeave Resources**. Select the fields that you want to monitor, such as the DataWeave Resource ID, Name, Namespace Prefix, and API Version.

- **[Implementing DataWeave in Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/dataweave/dataweaveinapex-impl.md)**


    Create DataWeave scripts as metadata and invoke them directly from Apex. Use class methods and exceptions in the DataWeave namespace to load and execute the scripts.

- **[Examples of DataWeave in Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/dataweave/dataweaveinapex-usecase.md)**


    Here are code samples that demonstrate DataWeave in Apex.

- **[Limitations of DataWeave in Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/dataweave/dataweaveinapex-limitations.md)**


    DataWeave in Apex has these limitations.

**See Also**

- [_Apex Reference Guide_: DataWeave Namespace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_dataweave.htm)
- [_Metadata API Developer Guide_: DataWeaveResource](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_dataweaveresource.htm)
- [_Salesforce DX Developer Guide_: DataWeaveResource](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/packaging_packageable_components.htm#mdc_dataweaveresource)
