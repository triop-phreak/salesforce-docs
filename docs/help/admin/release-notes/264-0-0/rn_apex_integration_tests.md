---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25f839e0005307817d30a5119e6783004467e20e281e5d5ef8ef455c2b90a4ca
title: Test External Services and HTTP Callouts in Apex Integration Tests (Developer Preview)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_apex_integration_tests.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_integration_tests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91c254ad942c74b3208aaadfe0859ae25cbc500b9f0e75a4f2bbd739ff12ffde
description: Write Apex integration tests that call real HTTP endpoints, including external service endpoints, without requiring mock callouts. Integration tests relax callout restrictions and transaction rollback semantics, so you can validate real service interactions and assert on actual side effects in your scratch org. With the new @BeforeClass annotation, you can now set up test data shared across methods within an integration test class.
products:
  - Cross Cloud
release: "264"
---
# Test External Services and HTTP Callouts in Apex Integration Tests (Developer Preview)

Write Apex integration tests that call real HTTP endpoints, including external service endpoints, without requiring mock callouts. Integration tests relax callout restrictions and transaction rollback semantics, so you can validate real service interactions and assert on actual side effects in your scratch org. With the new `@BeforeClass` annotation, you can now set up test data shared across methods within an integration test class.

**Where:** This feature is available to scratch orgs in Lightning Experience and Salesforce Classic in Developer editions.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_important.png)

Important This feature is available as a developer preview. This feature isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don’t implement functionality in production with these commands or tools.

**Why:** Previously, Apex integration tests were available only for Agentforce and Data 360 interactions. With this release, integration tests allow HTTP callouts to any endpoint, including External Services configured via Named Credentials. Validate a full request-response cycle against actual external systems in scratch orgs and catch issues that mocks can’t surface, such as serialization mismatches, authentication failures, and timeout behavior.

**How:** To use integration tests, first enable the ApexIntegrationTests feature in your scratch org definition file.

```json
{
  "orgName": "My Company",
  "edition": "Developer",
  "features": ["ApexIntegrationTests"]
}
```

To write an integration test class, use the `@IntegrationTest` annotation on the class and each test method. To set up test data shared across all methods, use the `@BeforeClass` annotation. Use the `@TearDown` method to clean up data committed during test method execution.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note If a mock is registered via `Test.setMock()`, the mock takes precedence over real callouts. Remove mocks to test real endpoints.

```java
@IntegrationTest
public with sharing class ExternalServiceIntegrationTest {
    @BeforeClass
    static void setup() {
        Account a = new Account(Name = 'PaymentTestAccount');
        insert as user a;
        // Platform auto-commits. No commitTestOnly() needed in @BeforeClass
    }

    @IntegrationTest
    public static void testExternalServiceCallout() {
        Account a = [SELECT Id FROM Account
            WHERE Name = 'PaymentTestAccount'
            WITH USER_MODE];
        // Real HTTP callout — no mock required
        Http h = new Http();
        HttpRequest req = new HttpRequest();
        req.setEndpoint('callout:PaymentGateway/verify/' + a.Id);
        req.setMethod('GET');
        HttpResponse res = h.send(req);
        Assert.areEqual(200, res.getStatusCode());
        Assert.isTrue(res.getBody().contains('verified'));
    }

    @TearDown
    public static void tearDown() {
        delete [SELECT Id FROM Account WHERE Name = 'PaymentTestAccount'];
    }
}
```

To run an integration test, use the Tooling API REST resource /services/data/vXX.X/tooling/runTestsAsynchronous/. You can run only one concurrent integration test asynchronously. Synchronous testing isn’t available for integration tests.

#### See Also

- [_Apex Developer Guide_: Apex Integration Tests (Developer Preview)](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_testing_integration_testing.htm)
- [_Apex Developer Guide_: BeforeClass Annotation (Developer Preview)](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/apex_classes_annotation_BeforeClass.htm)
- [_Tooling API_: Run Tests Asynchronously](https://developer.salesforce.com/docs/atlas.en-us.264.0.api_tooling.meta/api_tooling/intro_rest_resources_testing_runner_async.htm)
- [_Salesforce Help_: External Services](https://help.salesforce.com/s/articleView?id=platform.external_services.htm&type=5&language=en_US)