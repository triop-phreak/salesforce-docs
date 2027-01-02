---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d7566efbea1302903a1b6f7ff308c7f8e3e38d13a1cfc04215acb82d89259d8
title: Omnistudio Business REST APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/omnistudio-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/omnistudio-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75aaae374e2ebc44ae6ba670c7d9db6f4f23441c3d70fe3286477de023dc361e
products:
  - Industry Solutions
---

# Omnistudio Business REST APIs

Omnistudio Business APIs are RESTful APIs that are sometimes available as Apex classes and methods. You can access Omnistudio APIs using REST endpoints. These REST APIs follow similar conventions as Connect REST APIs.

**note:** These APIs have been deprecated as of API version 55.0. In API version 55.0 and later, use the new [Business APIs in Business Rules Engine](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/business_rules_engine_connect_apis.htm).

Omnistudio provides a suite of services, components, and data model objects that combine to create Industry Cloud applications. Create guided interactions using data from your Salesforce org and external sources.

To understand the architecture, authentication, rate limits, and how the requests and responses work, see [Connect REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_what_is_chatter_connect.htm).

- **[Expression Set](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/omnistudio-calculation-procedure-apis-resources.md)**

  An expression set allow complex math to be configured within Omnistudio. Expression set is also known as calculation Procedure or evaluation service.

- **[Decision Matrix](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/omnistudio-decision-matrix-apis-resources.md)**

  A decision matrix is a table that looks up information using multiple input dimensions and returns the corresponding output value. Decision matrix is also known as calculation matrix.

- **[Data Mapper](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/omnistudio-data-mapper-apis.md)**

  The Data Mapper is a mapping tool that you use to read, transform, and write Salesforce data. Omnistudio Data Mapper is time-efficient and easier to maintain for data processing. Data Mappers typically supply data to Omniscripts, Integration Procedures, Flexcards, and Apex classes, and write the related updates to Salesforce.

- **[Integration Procedure](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/omnistudio-integration-procedure-apis.md)**

  Integration procedures can read and write data from Salesforce and external systems by using the REST API calls and Apex classes. An Integration Procedure can be called from an Omniscript, an API, or an Apex method, and can be a data source for a Flexcard. Integration Procedures can handle multiple data sources to read and write data.

- **[Omni Analytics](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/omnistudio-omni-analytics-apis.md)**

  Omni Analytics tracks Omnistudio component events and can store them internally, publish them as platform events, or send them to an external analytics vendor. Use these APIs to retrieve tracking metadata and store analytics logs.

**See Also**

- [Omnistudio Foundation Guide](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m000000nWyq/erXZ51SEaoeirtkzzlQnC5GehNzqvrSTTU3I1rOd3gs)
