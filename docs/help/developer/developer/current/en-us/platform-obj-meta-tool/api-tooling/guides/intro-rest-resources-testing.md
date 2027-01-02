---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1346340f46a6c9ab361db7edd3080a54088a63ff044eeb1975ea2a4c7a730dbd
title: REST Resources for Unit Testing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/intro-rest-resources-testing.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-testing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9faf224af7be8aa205a5b5dca9911546969046f1a1004255a6fb8d36ff3341b1
products:
  - Salesforce Platform
---

# REST Resources for Unit Testing

Retrieve and execute Apex and flow tests in one place. Get a complete view of your tests by using the Test Discovery API. Execute tests asynchronously or synchronously by using the Test Runner API. These APIs are both Tooling API REST resources.

**note:** The Test Discovery API and Test Runner API support only flow tests created with [automated flow testing](https://help.salesforce.com/s/articleView?id=platform.automate_flow_test_record_data_cloud_triggered.htm&type=5) in Flow Builder.

The base URI for these Tooling API REST resources is `https://domain/services/data/vXX.X/tooling/` where **_domain_** is your org’s My Domain login URL and _vXX.X_ is the API version number. For example: `https://mydomainname.my.salesforce.com/services/data/v68.0/tooling/`

- **[Retrieve Unit Tests](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-testing-discovery.md)**


    The Test Discovery API returns details about Apex and automated flow tests. This resource is available in Tooling API version 65.0 and later.

- **[Run Unit Tests Asynchronously](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-testing-runner-async.md)**


    Use the Test Runner API to execute Apex and flow tests asynchronously. Available for Apex tests in API version 30.0 and later. Available for automated flow tests in API version 65.0 and later.

- **[Run Unit Tests Synchronously](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-testing-runner-sync.md)**


    Use the Test Runner API to execute one or more Apex or flow tests synchronously. All test methods in a synchronous test run must be in the same class. Available for Apex tests in API version 30.0 and later. Available for automated flow tests in API version 65.0 and later. In API version 40.0 and later, running Apex tests synchronously using the POST method for /runTestsSynchronous/ requires the View Setup user permission.
