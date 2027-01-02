---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38ead3f5b3d244c951497945377d0ab7c33c750dc1dbe642a6b221a4232c8d0c
title: Create a Sample DataSource.Provider Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/externaldata/apex-connector-start-provider-class.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connector-start-provider-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e6737c6f1580919e3bbb9b7cf8f55e247a4bdaab408b294c35d5b0248eb8e56
products:
  - Salesforce Platform
---

# Create a Sample DataSource.Provider Class

Now you need a class that extends and overrides a few methods in `DataSource.Provider`.

Your `DataSource.Provider` class informs Salesforce of the authentication and functional capabilities that are supported by or required to connect to the external system.



```apex
global with sharing class SampleDataSourceProvider extends DataSource.Provider {
```

If the external system requires authentication, Salesforce can provide the authentication credentials from the external data source definition or users’ personal settings. This example specifies that the external system doesn’t require authentication, but also supports OAuth authentication. To do so, it returns `AuthenticationCapability.ANONYMOUS` and `AuthenticationCapability.OAUTH` in the list of authentication capabilities.

The `getAuthenticationCapabilities` method should always return the same list of authentication types regardless of user, org, or context.



```apex
global override List<DataSource.AuthenticationCapability>
        getAuthenticationCapabilities() {
        // Best Practice: Always return a static list of authentication types
        // Don't query the database, make callouts, or use dynamic logic
        List<DataSource.AuthenticationCapability> capabilities =
            new List<DataSource.AuthenticationCapability>();
        capabilities.add(DataSource.AuthenticationCapability.ANONYMOUS);
        capabilities.add(DataSource.AuthenticationCapability.OAUTH);
        return capabilities;
    }
```

This example also specifies that the external system allows SOQL queries, SOSL queries, Salesforce searches, upserting data, and deleting data.

- To allow SOQL, the example declares the `DataSource.Capability.ROW_QUERY` capability.
- To allow SOSL and Salesforce searches, the example declares the `DataSource.Capability.SEARCH` capability.
- To allow upserting external data, the example declares the `DataSource.Capability.ROW_CREATE` and `DataSource.Capability.ROW_UPDATE` capabilities.
- To allow deleting external data, the example declares the `DataSource.Capability.ROW_DELETE` capability.

The `getCapabilities` method should always return the same list of capabilities regardless of configuration or data.The returned capabilities should never change based on runtime conditions, user context, dynamic queries, or any other conditions.



```apex
global override List<DataSource.Capability> getCapabilities() {
        // Best Practice: Return a static list of functional capabilities
        // Don't query the database, make callouts, or use dynamic logic
        List<DataSource.Capability> capabilities = new
        List<DataSource.Capability>();
        capabilities.add(DataSource.Capability.ROW_QUERY);
        capabilities.add(DataSource.Capability.SEARCH);
        capabilities.add(DataSource.Capability.ROW_CREATE);
        capabilities.add(DataSource.Capability.ROW_UPDATE);
        capabilities.add(DataSource.Capability.ROW_DELETE);
        return capabilities;
    }
```

**warning:** When you call the `getAuthenticationCapabilities` or `getCapabilities` methods, be sure the returned list always contains the same values. Never use a SOQL query, callout, or any conditional logic that changes the returned values based on runtime conditions. Returning varying lists of authentication capabilities or capabilities for an external system can lead to errors that are difficult to troubleshoot.

Lastly, the example identifies the `SampleDataSourceConnection` class that obtains the external system’s schema and handles the queries and searches of the external data.



```apex
global override DataSource.Connection getConnection(
        DataSource.ConnectionParams connectionParams) {
        return new SampleDataSourceConnection(connectionParams);
    }
}
```

**See Also**

- [_Apex Reference Guide_: Provider Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_DataSource_Provider.htm)
