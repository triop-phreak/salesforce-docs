---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0fd2886b51365c82a339b414238985d7973e8744a647ea37d1181e5914cd1d3
title: Writing Tests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/intro/apex-intro-writing-tests.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-writing-tests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ed0358339dbaf9e419284155cbbcaeec1c2680e5b092075e37689c6a7c89224
products:
  - Salesforce Platform
---

# Writing Tests

Testing is the key to successful long-term development and is a critical component of the development process. We strongly recommend that you use a _test-driven development_ process, that is, test development that occurs at the same time as code development.

To facilitate the development of robust, error-free code, Apex supports the creation and execution of _unit tests_. Unit tests are class methods that verify whether a particular piece of code is working properly. Unit test methods take no arguments, commit no data to the database, and send no emails. Such methods are flagged with the `@IsTest` annotation in the method definition. Unit test methods must be defined in test classes, that is, classes annotated with `@IsTest`.

**note:** The `@IsTest` annotation on methods is equivalent to the `testMethod` keyword. As best practice, Salesforce recommends that you use `@IsTest` rather than `testMethod`. The `testMethod` keyword may be versioned out in a future release.

In addition, before you deploy Apex or package it for the AppExchange, the following must be true.

- Unit tests must cover at least 75% of your Apex code, and all of those tests must complete successfully.

  Note the following.

  - When deploying Apex to a production organization, each unit test in your organization namespace is executed by default.
  - Calls to `System.debug` aren’t counted as part of Apex code coverage.
  - Test methods and test classes aren’t counted as part of Apex code coverage.
  - While only 75% of your Apex code must be covered by tests, don’t focus on the percentage of code that is covered. Instead, make sure that every use case of your application is covered, including positive and negative cases, as well as bulk and single records. This approach ensures that 75% or more of your code is covered by unit tests.

- Every trigger must have some test coverage.
- All classes and triggers must compile successfully.

For more information on writing tests, see [Testing Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/testing/apex-testing.md).
