---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e87ccb3c10709f1b30f9119b05cd076600bef49bbb3e8bae70146058500c6ac
title: Testing HTTP Callouts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/callouts/apex-classes-restful-http-testing.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-restful-http-testing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d65abcd1c5e8b7e243dd324d218b6bf7442c639d96dfde3444d599889973956d
products:
  - Salesforce Platform
---

# Testing HTTP Callouts

To deploy or package Apex, 75% of your code must have test coverage. By default, test methods don’t support HTTP callouts, so tests that perform callouts fail. Enable HTTP callout testing by instructing Apex to generate mock responses in tests, using `Test.setMock`.

Specify the mock response in one of the following ways.

- [By implementing the `HttpCalloutMock` interface](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-restful-http-testing-httpcalloutmock.md)
- [By using Static Resources with `StaticResourceCalloutMock` or `MultiStaticResourceCalloutMock`](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-restful-http-testing-static.md)

To enable running DML operations before mock callouts in your test methods, see [Performing DML Operations and Mock Callouts](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-restful-http-testing-dml.md).

- **[Testing HTTP Callouts by Implementing the HttpCalloutMock Interface](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-restful-http-testing-httpcalloutmock.md)**

- **[Testing HTTP Callouts Using Static Resources](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-restful-http-testing-static.md)**

- **[Performing DML Operations and Mock Callouts](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-restful-http-testing-dml.md)**
