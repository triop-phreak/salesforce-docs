---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64879b21e448ea9fb59ed8196eddd3dc34b2c7a75b6a8e512bb4897f7c092ab3
title: Connect in Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/connectapi-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab21b56a84a36a9fd48e4f9330d3bbaaf1ef5928b56f9f59fdbcb43a773afe05
products:
  - Salesforce Platform
---

# Connect in Apex

Use Connect in Apex to develop custom experiences in Salesforce. Connect in Apex provides programmatic access to B2B Commerce, CMS managed content, Experience Cloud sites, topics, and more. Create Apex pages that display Chatter feeds, post feed items with mentions and topics, and update user and group photos. Create triggers that update Chatter feeds.

Many Connect REST API resource actions are exposed as static methods on Apex classes in the `ConnectApi` namespace. These methods use other `ConnectApi` classes to input and return information. The `ConnectApi` namespace is referred to as _Connect in Apex._

In Apex, you can access some Connect data using SOQL queries and objects. However, it’s simpler to expose data in `ConnectApi` classes, and data is localized and structured for display. For example, instead of making several calls to access and assemble a feed, you can do it with a single call.

Connect in Apex methods execute in the context of the user executing the methods. The code has access to whatever the context user has access to. It doesn’t run in system mode.

For Connect in Apex reference information, see [ConnectApi Namespace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm).

- **[Connect in Apex Examples](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/examples/connectapi-examples.md)**


    Use these examples to perform common tasks with Connect in Apex.

- **[Connect in Apex Features](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/features/connectapi-features.md)**


    This topic describes which classes and methods to use to work with common Connect in Apex features.

- **[Using ConnectApi Input and Output Classes](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connectapi-inputs-outputs.md)**


    Some classes in the `ConnectApi` namespace contain static methods that access Connect REST API data. The `ConnectApi` namespace also contains input classes to pass as parameters and output classes that calls to the static methods return.

- **[Understanding Limits for ConnectApi Classes](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connect-api-limits.md)**


    Limits for methods in the `ConnectApi` namespace are different than the limits for other Apex classes.

- **[Packaging ConnectApi Classes](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connect-api-packaging.md)**


    If you include `ConnectApi` classes in a package, be aware of Chatter dependencies.

- **[Serializing and Deserializing ConnectApi Objects](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connectapi-serialization.md)**


    When `ConnectApi` output objects are serialized into JSON, the structure is similar to the JSON returned from Connect REST API. When `ConnectApi` input objects are deserialized from JSON, the format is also similar to Connect REST API.

- **[ConnectApi Versioning and Equality Checking](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connectapi-versioning.md)**


    Versioning in `ConnectApi` classes follows specific rules that are different than the rules for other Apex classes.

- **[Casting ConnectApi Objects](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connectapi-casting.md)**


    It may be useful to downcast some `ConnectApi` output objects to a more specific type.

- **[Wildcards](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/intro-wildcards.md)**


    Use wildcard characters to match text patterns in Connect REST API and Connect in Apex searches.

- **[Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.md)**


    Like all Apex code, Connect in Apex code requires test coverage.

- **[Differences Between ConnectApi Classes and Other Apex Classes](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connectapi-differences.md)**


    Note these additional differences between `ConnectApi` classes and other Apex classes.
