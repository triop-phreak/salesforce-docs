---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 591649fcb7d24a630b21ccbf4106382a2b06d90cc2fb6512a1705f2e8c18d24f
title: Apex Integration Tests (Developer Preview)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/testing/apex-testing-integration-testing.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-integration-testing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 606091b65318a425c9e2f66f3691f2ed75254ae87237b94664778b9c274ce105
products:
  - Salesforce Platform
---

# Apex Integration Tests (Developer Preview)

Use Apex integration tests to write end-to-end tests that exercise real interactions between your Salesforce org and external services, including Agentforce and Data 360, as well as HTTP endpoints. Unlike standard Apex unit tests, integration tests relax callout restrictions and transaction rollback semantics, so your tests can make real service calls, commit data mid-transaction, and make assertions on expected outcomes. As a developer preview feature, integration tests are available only in scratch orgs. You can’t run them in production orgs or during metadata deployments.

**note:** The Apex Integration Tests feature is available as a developer preview in scratch orgs as of Summer ’26 (API version 67.0). The feature isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don't implement functionality developed with these commands or tools in your production package.

## How Integration Tests Compare to Unit Tests

Integration tests complement, rather than replace, existing Apex unit tests. Unit tests remain the right choice for testing isolated business logic, triggers, and flows. Integration tests are for scenarios that require real service interactions across transaction boundaries. Use integration tests used in these ways.

- Test HTTP callouts and verify their side effects on org data.
- Run real SOQL queries against Data 360 data model objects (DMOs) without stub mocks.
- Test behavior that depends on committed data, such as field history tracking across updates.

This table shows the key differences between standard Apex unit tests (`@IsTest`) and integration tests (`@IntegrationTest`).

|                                                                   | Unit Tests                                                                                | Integration Tests                                                                                                                                                                                                                                                                    |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| HTTP endpoints, Agentforce, Data 360, and other external services | Blocked; require mocks                                                                    | Allowed                                                                                                                                                                                                                                                                              |
| Test setup                                                        | Use `@TestSetup`. Changes to setup data are rolled back after each test method execution. | Use `@BeforeClass`. Changes to setup data persist between test method executions, unless you use a `@TearDown` method to clean up changed test data.                                                                                                                                 |
| Transaction behavior                                              | Auto-rollback                                                                             | Data committed. To clean up data changes between test method executions, use `@TearDown` for cleanup, which runs after every test method execution. To clean up setup data created in the `@BeforeClass` method, use `@AfterClass`, which runs once after all test methods complete. |
| Data visibility                                                   | Test data silo by default                                                                 | `SeeAllData=true` by default                                                                                                                                                                                                                                                         |
| Code coverage                                                     | Counts toward deployment code coverage requirements                                       | Doesn’t count toward deployment code coverage requirements                                                                                                                                                                                                                           |
| Metadata deployments                                              | Included. Unit tests are executed in metadata deployment.                                 | Excluded                                                                                                                                                                                                                                                                             |
| Execution                                                         | Synchronous or asynchronous                                                               | Asynchronous only. Allowed only 1 concurrent execution per org.                                                                                                                                                                                                                      |
| Maximum runtime                                                   | Standard limits                                                                           | 10 minutes                                                                                                                                                                                                                                                                           |

## Enable Integration Tests in a Scratch Org Definition File

Before you can run Apex integration tests, you must have a scratch org with the `ApexIntegrationTests` feature enabled.

To enable the feature, add `ApexIntegrationTests` to the features array in the `config/project-scratch-def.json` of your Salesforce DX project.



```apex
{
  "orgName": "Company",
  "edition": "Developer",
  "features": ["ApexIntegrationTests"]
}
```

To create a scratch org with this definition, use the `org create scratch` Salesforce CLI command.

For more information about scratch org development, see [Scratch Orgs](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs.htm) in the _Salesforce DX Developer Guide_.

## Create an Integration Test Class

To create an Apex integration test class, use these annotations and methods.

### `@IntegrationTest`

This annotation marks a class and its test methods as integration tests. A class annotated with `@IntegrationTest` can only contain integration test methods and helper methods. You can’t annotate a class with both `@IntegrationTest` and `@IsTest` annotations. You can’t call integration test methods from non-test contexts or from `@IsTest` test methods. However, integration tests can call methods in `@IsTest` utility classes such as shared test data factories.

### `@BeforeClass`

This annotation marks one static `void` method that runs once before all integration test methods in a class. Only one `@BeforeClass` method is allowed in a class. Use this method to create test data shared by the test methods. The platform automatically commits the transaction when the method completes successfully. If this method fails, all integration tests in the class fail without running, and `@TearDown` and `@AfterClass` are skipped. Static variables set in `@BeforeClass` aren’t available to subsequent test methods. Changed test data persists between test method executions and isn’t rolled back. You can’t call `IntegrationTest.commitTestOnly()` from a `@BeforeClass` method.

### `@TearDown`

This annotation marks a static cleanup method that runs after each test method completes, regardless of whether the test passes or fails. Only one `@TearDown` method is allowed in a class. Use this method to clean up data created by the test method. Don’t delete data created by `@BeforeClass`, because subsequent test methods can’t access it. The teardown transaction auto-commits at the end of the execution. You can’t call `IntegrationTest.commitTestOnly()` from a `@TearDown` method. If the `@TearDown` method fails due to an uncaught exception, the prior integration test is marked as a failure.

### `@AfterClass`

This annotation marks a static cleanup method that runs one time after all test methods in an integration test class complete. Use this annotation to clean up data created in the `@BeforeClass` method. Only one `@AfterClass` method is allowed per integration test class. The method must be static, return void, and take no arguments. You can’t call `IntegrationTest.commitTestOnly()` from an `@AfterClass` method. If successful, the `@AfterClass` transaction auto-commits at the end of the execution. If the `@AfterClass` method fails following a successful test method execution, the system logs the `@AfterClass` error independently and its changes are rolled back. The test method itself retains its passing status.

### `IntegrationTest.commitTestOnly()`

This method commits data to the database mid-transaction so that it’s visible to other threads and services. It resets the uncommitted work checkpoint, so subsequent callouts don’t fail. The method also resets tracking for mixed DML operations, so you can perform setup sObject and non-setup sObject DML in separate commit windows. The method can only be called from an `@IntegrationTest` method. Calling it from outside an integration test context results in a runtime error: `Test.commitTestOnly() can only be called from integration testMethods`. When you call `IntegrationTest.commitTestOnly()`, active savepoints created with `Database.setSavepoint()` are committed and released. Records locked with the `FOR UPDATE` SOQL clause are also released.

This example uses `@BeforeClass` to create an account and contact that are available to two integration test methods. One method calls an external service through a Named Credential and stores the returned ID on the account. The other invokes an Agentforce action that summarizes the shared account data. The `@TearDown` method clears the field updated by the external service but preserves the shared records so that each test method can access them. After all tests complete, the `@AfterClass` method deletes the shared records entirely.



```apex
@IntegrationTest
public class AccountServiceIntegrationTest {

    @BeforeClass
    static void setup() {
        Account a = new Account(Name = 'IntegrationAccount', Industry = 'Technology');
        insert as user a;

        Contact c = new Contact(FirstName = 'Shared', LastName = 'Contact', AccountId = a.Id);
        insert as user c;
        // Platform auto-commits — do NOT call commitTestOnly() here
    }

    @IntegrationTest
    public static void testExternalServiceSeesAccount() {
        Account a = [SELECT Id FROM Account WHERE Name = 'IntegrationAccount'];

        Http h = new Http();
        HttpRequest req = new HttpRequest();
        req.setEndpoint('callout:MyService/accounts/' + a.Id);
        req.setMethod('GET');
        HttpResponse res = h.send(req);
        Assert.areEqual(200, res.getStatusCode());

        a.ExternalId__c = res.getBody();
        update as user a;
    }

    @IntegrationTest
    public static void testAgentSummarizesAccount() {
        Invocable.Action action = Invocable.Action.createCustomAction(
            'generateAiAgentResponse', 'Copilot_for_Salesforce@1.1.0');
        action.setInvocationParameter('userMessage', 'Summarize IntegrationAccount');
        List<Invocable.Action.Result> results = action.invoke();
        String response = results[0].getOutputParameters().get('agentResponse').toString();
        Assert.isTrue(response.contains('Technology'));
    }

    @TearDown
    public static void tearDown() {

        // Clear Account External ID
        Account a = [SELECT Id FROM Account WHERE Name = 'IntegrationAccount'];
        a.ExternalId__c = null;
        update as user a;

    }

    @AfterClass
    public static void cleanup() {

        // Delete records created in @BeforeClass
        Account a = [SELECT Id FROM Account
            WHERE Name = 'IntegrationAccount' AND Industry = 'Technology'];
        Contact c = [SELECT Id FROM Contact WHERE AccountId = :a.Id];
        delete as user c;
        delete as user a;
        // Platform auto-commits — do NOT call commitTestOnly() here
    }
}

```

## Test an Agent Action

An integration test can invoke an agent with an invocable action and assert on the response. The `commitTestOnly()` call before the agent invocation is critical. Without it, the record you created exists only in your pending transaction and is invisible to the Agentforce planner service.



```apex
@IntegrationTest
public with sharing class AgentforceIntegrationTest {

    @IntegrationTest
    public static void testAgentSummarizesAccount() {

        Account a = new Account(Name = 'AgentDemoAccount', AnnualRevenue = 1000000);
        insert as user a;
        IntegrationTest.commitTestOnly();

        Invocable.Action action = Invocable.Action.createCustomAction(
            'generateAiAgentResponse',
            'Demo_Action'
        );
        action.setInvocationParameter('userMessage', 'Summarize my Account ' + a.Id);

        List<Invocable.Action.Result> results = action.invoke();
        String response = results[0].getOutputParameters().get('agentResponse').toString();

        Assert.isNotNull(response, 'Agent should return a response');
        Assert.isTrue(response.contains('AgentDemoAccount'),
            'Response should reference the account name');
    }

    @TearDown
    public static void tearDown() {
        delete as user [SELECT Id FROM Account WHERE Name = 'AgentDemoAccount'];
    }
}

```

This example uses the [AdvancedInputBindings](https://developer.salesforce.com/sample-apps/agent-script-recipes/action-configuration/advanced-input-bindings) agent script recipe. It tests the generation of a sales report for Q2 2026.



```apex
@IntegrationTest
public with sharing class AdvancedInputBindingsIntegrationTest {
    @IntegrationTest
    public static void testAgentUpdate() {
        // Invoke Agentforce service (callout allowed in integration tests)
        Invocable.Action action = Invocable.Action.createCustomAction(
            'generateAiAgentResponse',
            'AdvancedInputBindings'
        );

        String prompt = 'Generate a sales report for Q2 2026';
        action.setInvocationParameter('userMessage', prompt);
        List<Invocable.Action.Result> results = action.invoke();

        String response = results[0].getOutputParameters().get('agentResponse').toString();
        Schema.DescribeSObjectResult r = ASR_Report_Log__c.sObjectType.getDescribe();
        String keyPrefix = r.getKeyPrefix();
        Assert.isTrue(response.contains(keyPrefix), 'Expected agent response to create an sObject');

        // query and assert the report was created
        List<ASR_Report_Log__c> logs = [
            SELECT Id, Report_Type__c, User_ID__c, Format__c
            FROM ASR_Report_Log__c
            WHERE Start_Date__c = 2026-04-01
        ];
        Assert.areEqual(1, logs.size(), 'Report log should be created');
    }

    @TearDown
    public static void destroyTestRecords() {
        List<ASR_Report_Log__c> testRecords = [
            SELECT Id, Report_Type__c, User_ID__c, Format__c
            FROM ASR_Report_Log__c
            WHERE Start_Date__c = 2026-04-01
        ];

        if (testRecords.size() > 0) {
            delete testRecords;
        }
    }
}

```

## Test a Data 360 SOQL Query

Query Data 360 data model objects (DMOs) directly in integration tests without using `SoqlStubProvider` or `Test.createSoqlStub`. In standard unit tests, SOQL queries against DMO objects require stub mocks. Integration tests bypass this restriction for Data 360 entities.



```apex
@IntegrationTest
public with sharing class DataCloudQueryIntegrationTest {

    @IntegrationTest
    public static void testDMOQuery() {
        List<SObject> rows = Database.query('SELECT Id FROM Account__dlm WITH USER_MODE LIMIT 1');
        Assert.areEqual(1, rows.size(), 'Data 360 query should return 1 row');
    }
}

```

## Test as a Specific User

Use `System.runAs()` to run integration test logic as a specific user, including setting up the necessary permission set assignments.



```apex
@IntegrationTest
public with sharing class RunAsIntegrationTest {

    @IntegrationTest
    public static void testAgentResponseAsStandardUser() {
        User u = [SELECT Id FROM User WHERE Alias = 'tstUsr' LIMIT 1];

        System.runAs(u) {
            Account a = new Account(Name = 'AgentDemoAccount');
            insert as user a;
            IntegrationTest.commitTestOnly();

            Invocable.Action action = Invocable.Action.createCustomAction(
                'generateAiAgentResponse',
                'Demo_Action'
            );
            String prompt = 'Summarize my Account ' + a.Id;
            action.setInvocationParameter('userMessage', prompt);
            List<Invocable.Action.Result> results = action.invoke();

            String response = results[0].getOutputParameters()
                .get('agentResponse').toString();
            Assert.isTrue(response.contains('AgentDemoAccount'));
        }
    }

    @TearDown
    public static void tearDown() {
        delete as user [SELECT Id FROM Account WHERE Name = 'AgentDemoAccount'];
    }
}

```

## Test External HTTP Callouts

Integration tests can make real HTTP callouts to external endpoints, including endpoints configured with Named Credentials and External Services, without a mock. If you register a mock with `Test.setMock()`, the mock takes precedence over real callouts. Remove registered mocks to test real endpoints.



```apex
@IntegrationTest
public class ExternalServiceIntegrationTest {
    @BeforeClass
    static void setup() {
        Account a = new Account(Name = 'PaymentTestAccount');
        insert a;
        // Platform auto-commits — no commitTestOnly() needed in @BeforeClass
    }

    @IntegrationTest
    public static void testExternalServiceCallout() {
        Account a = [SELECT Id FROM Account WHERE Name = 'PaymentTestAccount'];

        // Real HTTP callout — no mock required
        Http h = new Http();
        HttpRequest req = new HttpRequest();
        req.setEndpoint('callout:PaymentGateway/verify/' + a.Id);
        req.setMethod('GET');
        HttpResponse res = h.send(req);

        Assert.areEqual(200, res.getStatusCode());
        Assert.isTrue(res.getBody().contains('verified'));
    }

    @AfterClass
    public static void cleanup() {
        delete [SELECT Id FROM Account WHERE Name = 'PaymentTestAccount'];
    }
}

```

## Use Test.startTest() and Test.stopTest() with Asynchronous Apex

Asynchronous Apex operations enqueued in integration tests can be dequeued synchronously using the `Test.startTest()` and `Test.stopTest()` pattern.



```apex
@IntegrationTest
public with sharing class AsyncIntegrationTest {

    public with sharing class AccountProcessorQueueable implements Queueable {
        private Id accountId;

        public AccountProcessorQueueable(Id accountId) {
            this.accountId = accountId;
        }

        public void execute(QueueableContext context) {
            Account a = [SELECT Id, Name FROM Account WHERE Id = :accountId WITH USER_MODE];
            a.Industry = 'Technology';
            update as user a;
        }
    }

    @IntegrationTest
    public static void testQueueableExecution() {
        Account a = new Account(Name = 'Async Test Account');
        insert as user a;
        IntegrationTest.commitTestOnly();

        Test.startTest();
        Id jobId = System.enqueueJob(new AccountProcessorQueueable(a.Id));
        Test.stopTest();

        Account updated = [SELECT Industry FROM Account WHERE Id = :a.Id WITH USER_MODE];
        Assert.areEqual('Technology', updated.Industry,
            'Queueable should have updated the industry');

        AsyncApexJob job = [
            SELECT Status, NumberOfErrors
            FROM AsyncApexJob WHERE Id = :jobId
            WITH USER_MODE
        ];
        Assert.areEqual('Completed', job.Status);
        Assert.areEqual(0, job.NumberOfErrors);
    }
    @TearDown
    public static void tearDown() {
        delete as user [SELECT Id FROM Account WHERE Name = 'Async Test Account'];
    }
}

```

## Create Multiple Commits Within a Transaction

Use `IntegrationTest.commitTestOnly()` multiple times with a test method to commit data progressively, which is useful when later operations depend on previously committed records.



```apex
@IntegrationTest
public with sharing class MultiCommitIntegrationTest {

    @IntegrationTest
    public static void testMultipleCommits() {
        Account a = new Account(Name = 'Commit Test Account');
        insert as user a;
        IntegrationTest.commitTestOnly();

        a.Website = 'example.com';
        update as user a;
        IntegrationTest.commitTestOnly();

        Contact c = new Contact(
            FirstName = 'Test',
            LastName = 'Contact',
            AccountId = a.Id
        );
        insert as user c;
        IntegrationTest.commitTestOnly();

        Assert.areEqual(1,
            [SELECT COUNT() FROM Account WHERE Name = 'Commit Test Account' WITH USER_MODE]);
        Assert.areEqual(1,
            [SELECT COUNT() FROM Contact WHERE AccountId = :a.Id WITH USER_MODE]);
    }

    @TearDown
    public static void tearDown() {
        delete as user [SELECT Id FROM Contact WHERE LastName = 'Contact'];
        delete as user [SELECT Id FROM Account WHERE Name = 'Commit Test Account'];
    }
}

```

## Test Field History Tracking

Standard unit tests roll back all data, so field history records are never created. Integration tests commit data, which makes it possible to assert on field history.



```apex
@IntegrationTest
public with sharing class FieldHistoryIntegrationTest {

    @IntegrationTest
    public static void testFieldHistoryIsTracked() {
        Account a = new Account(Name = 'HistoryTestAccount', Website = 'example.com');
        insert as user a;
        IntegrationTest.commitTestOnly();

        a.Website = 'salesforce.com';
        update as user a;
        IntegrationTest.commitTestOnly();

        List<AccountHistory> history = [
            SELECT Id FROM AccountHistory WHERE AccountId = :a.Id
            WITH USER_MODE
        ];
        Assert.isTrue(history.size() > 0, 'Expected field history to be tracked');
    }

    @TearDown
    public static void tearDown() {
        delete as user [SELECT Id FROM Account WHERE Name = 'HistoryTestAccount'];
    }
}

```

## Run an Integration Test

The `@BeforeClass`, `@TearDown`, and `@AfterClass` methods commit their transactions automatically when they complete successfully. Data created during the test persists unless explicitly deleted in a `@TearDown` or `@AfterClass` method.

Integration tests are considered a distinct “IntegrationTest” category that’s separate from Apex unit tests, flow tests, and Agentforce tests. You can discover and run them asynchronously by using the [Salesforce CLI](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_apex_run_test.html) or the [Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_rest_resources_testing_runner_async.htm). You can run only 1 integration test class per org at a time.

Synchronous testing isn’t available for integration tests. Integration tests are excluded from `RunAllTests` during metadata deployments.

## Integration Testing Best Practices

- Always implement `@TearDown` or `@AfterClass` methods. Because integration tests commit data to the database, test data that is not torn down after the test run can impact subsequent runs. Delete records in the correct order in `@TearDown` and `@AfterClass` methods. When you create related records, delete child records before parent records to avoid foreign key constraint issues.
- Use `commitTestOnly()` before callouts to services that must access data from your test transaction. These services operate on separate threads that can’t see uncommitted data in your test’s pending transaction.
- Keep integration tests focused on integration concerns. Test isolated business logic with standard `@IsTest` unit tests. Reserve integration tests for scenarios that require real service interactions.
- Be aware of concurrency limits. Only one integration test can run per org at a time. Design your test suite accordingly, and prefer shorter, more focused tests over long monolithic ones. Integration tests have access to and can commit data to your org (`seeAllData=true`). Be mindful of other requests that may be trying to write to the same data rows in your org if you use existing data from your org.
- Create setup data and avoid reusing org data to avoid row lock contention.
- Plan for the 10-minute runtime limit. If a test involves multiple slow service calls, consider splitting it into separate test methods.
- When you register a `HttpCalloutMock`, the mock takes precedence over a real HTTP callout.

## Integration Testing Limitations and Considerations

- During developer preview, integration testing can only run in scratch orgs. Integration tests aren’t available in production orgs, sandboxes, or during metadata deployments.
- Integration tests don’t count toward code coverage requirements.
- There is no `@TestVisible` access. Unlike `@IsTest` classes, `@IntegrationTest` classes can’t access private members annotated with `@TestVisible` in the test classes.
- When using the `@BeforeClass` annotation, be aware that changed test data persists between test method executions and isn’t rolled back at the end of the test.
- The`@BeforeClass` method runs only once per test class, but the `@TearDown` method transaction runs after each test method. Deleting `@BeforeClass` data from the `@TearDown` method leaves subsequent test methods without the required test data. To delete `@BeforeClass` data, use an `@AfterClass` method.
- Only asynchronous execution is supported. Only one test runs per org at a time.
- Asynchronous Apex governor limits (for SOQL, DML, CPU and heap limits) apply to integration testing. See [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/limits/apex-gov-limits.md).
- Integration tests share the same 24-hour limit on asynchronous Apex test runs with flow tests and unit tests.

**See Also**

- [What Are Apex Unit Tests?](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-unit-tests.md)
- [Build a Mocking Framework with the Stub API](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-stub-api.md)
- [Mock SOQL Tests for Data 360 Data Model Objects](https://developer.salesforce.com/docs/platform/apex-dev/references/forcecom/datacloudinapex/mocksoqltestsfordmos.md)
- [_Apex Reference Guide_: Invocable.Action Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Invocable_Action.htm)
