---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92afe6e73693856bd864877104072d6607dbf2c70e0d1681ddd5e53334184df9
title: Considerations for the Apex Connector Framework
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/externaldata/apex-connector-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connector-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87799c121e3b8583f6afe1f23a1925029a816f5806f2eb0e751374253c56dc16
products:
  - Salesforce Platform
---

# Considerations for the Apex Connector Framework

Understand the limits and considerations for creating Salesforce Connect custom adapters with the Apex Connector Framework.

- If you change and save a `DataSource.Connection` class, resave the corresponding `DataSource.Provider` class. Otherwise, when you define the external data source, the custom adapter doesn’t appear as an option for the `Type` field. Also, the associated external objects’ custom tabs no longer appear in the Salesforce UI.
- DML operations aren’t allowed in the Apex code that comprises the custom adapter.
- Make sure that you understand the limits of the external system’s APIs. For example, some external systems accept only requests for up to 40 rows.
- Apex data type limitations:

  - Double—The value loses precision beyond 18 significant digits. For higher precision, use decimals instead of doubles.
  - String—If the length is greater than 255 characters, the string is mapped to a long text area field in Salesforce.

- Custom adapters for Salesforce Connect are subject to the same limitations as any other Apex code. For example:

  - All Apex governor limits apply.
  - Test methods don’t support web service callouts. Tests that perform web service callouts fail. For an example that shows how to avoid these failing tests by returning mock responses, see [Google Drive™ Custom Adapter for Salesforce Connect](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connector-example-google-drive.md).

- In Apex tests, use dynamic SOQL to query external objects. Tests that perform static SOQL queries of external objects fail.

**See Also**

- [Dynamic SOQL](https://developer.salesforce.com/docs/platform/apex-dev/dynamic/apex-dynamic-soql.md)
