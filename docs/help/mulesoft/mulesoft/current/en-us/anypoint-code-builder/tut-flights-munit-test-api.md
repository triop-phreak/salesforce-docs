---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 874d62281edb0e4bbd4765423411801c1a5c3743d4ff6d1a1c5b12a6c3b27356
title: Test the American Flights API with MUnit
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/tut-flights-munit-test-api.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/tut-flights-munit-test-api
source_site: docs.mulesoft.com
content_type: documentation
content_hash: aae79fb909a4f5dfd872d91ca814a9a0b85c4f7ced748877451a62876e774724
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Test the American Flights API with MUnit

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After debugging your API flows locally, add automated MUnit tests to verify behavior and guard
against regressions before deployment.

In this tutorial section, you:

1.  Build a test manually in the canvas view, so you learn the parts of an MUnit test and how to
    work in the editor.

2.  Use MuleSoft Vibes to create a second test that mocks the database, so you can see how mocking
    works without building your test manually.

Before you begin, complete the debugging steps in
[Debug the American Flights API](https://docs.mulesoft.com/anypoint-code-builder/tut-flights-debug-api).

MUnit is MuleSoft’s unit testing framework for Mule applications. Use it to create automated tests
that verify your API behaves correctly. Anypoint Code Builder provides integrated support for
creating, running, and debugging MUnit tests through a Testing panel, canvas UI, and code editor.

An MUnit test consists of:

- **Test Suite**: A file containing one or more tests (saved as `*-test.xml` in `src/test/munit`).

- **Test Case**: An individual test that validates a specific behavior.

- **Behavior**: Setup and teardown conditions, including mocks of external systems (like databases)
  to isolate the logic under test.

- **Execution**: Invokes a flow or subflow.

- **Validation**: Asserts that the result matches expectations.

> [!NOTE] MUnit 3.4.0 or later is required for canvas-based test suite creation in Anypoint Code
> Builder.

## Create a Test Suite for the American Flights API

Create a test suite to contain the tests for your project.

1.  Navigate to `src/test/munit` in the Explorer panel.

2.  Right-click the `munit` folder and select **New MUnit Test Suite File**.

    ![The munit folder context menu with New MUnit Test Suite File selected](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-new-munit.png)

3.  Provide a name for the test suite: `american-flights-api-test.xml`.

4.  Press **Enter**.

    Anypoint Code Builder generates a new file with a basic structure.

## Create a Test for Database Operations

Now create your first test case to verify a database query returns flight data successfully. This
test uses the actual database configuration from your implementation project.

1.  Open the test file (`american-flights-api-test.xml`) in canvas view.

2.  Click **Build a Test** to start.

3.  Click the **Test** component and change its name to `test-database-query`.

4.  In the **Execution** section, click **+** and select **Connectors > Database > Select**.

5.  Click the **Database - Select** operation and specify these values:

    - **Connection Config**: `Config` (select the existing database configuration)

    - **SQL Query Text**: `SELECT * FROM american`

6.  In the **Validation** section, click **+** and select **MUnit Test Modules > Assert that**.

7.  Click the **Assert that** component and specify these values:

    - **Expression**: `sizeOf(payload)`

    - **Is**: `MunitTools::greaterThan(0)`

    - **Message**: `Should return at least one flight`

      Ensure **Expression mode** (![The Expression mode icon.](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-function.svg)) is
      enabled so expressions are recognized

      ![The Assert that component with Expression mode enabled](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-expression-mode-enabled.png)

      This validation checks that the database query returned at least one record.

## Create a Test with Mocks Using MuleSoft Vibes

While the previous example tested a database operation directly, you can also test your API flows by
mocking their dependencies. With this approach, your tests run without requiring external systems
like databases.

Use MuleSoft Vibes to create the test by sending this message:

```command
Add an MUnit test for the GET /flights flow in american-flights-api-test.xml.
Mock the database call to return two sample flights, and verify the flow returns both.
```

The generated test might vary because the prompt is general, but you should get a test similar to
this:

![The get-flights-returns-two-flights test in the canvas. Behavior contains a Mock All Flights DB Select component, Execution contains a Call get flights flow component, and Validation contains three assertions: Assert two flights returned, Assert first flight ID, and Assert second flight ID](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-test-mocking.png)

The test mocks the **All Flights** Database Select that you created in
[Implement the American Flights API](https://docs.mulesoft.com/anypoint-code-builder/tut-flights-implement-api), so the flow returns the sample
flights instead of querying the real database.

## Run the Tests

Run both tests together to confirm that the first one passes against the real database and the
second one passes using only mocked data.

1.  In the Testing panel, click **Run all the tests in this file**
    (![1.5%](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-munit-run-test.png)) and select **Run Test**.

    ![The MUnit toolbar with The Run Test and Run Test With Coverage options showing](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-munit-toolbar-run-tests.png)

2.  View the test results in the **Testing** panel.

    ![The testing panel results showing both tests passed.](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-munit-test-run-results.png)

## Measure Test Coverage

MUnit provides built-in coverage reporting that measures the percentage of event processors executed
by your tests. Aim for at least 80% coverage for production APIs.

After you run tests with coverage, you can view the results in the **Test Coverage** panel or in the
console output. The Explorer panel also displays coverage metrics alongside your files, making it
easy to identify which parts of your application need additional test coverage.

To run tests with coverage:

1.  In the Testing panel, click **Run all the tests in this file**
    (![1.5%](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-munit-run-test.png)).

    ![The MUnit toolbar with The Run Test and Run Test With Coverage options showing](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-munit-toolbar-run-tests.png)

2.  Click **Run Test With Coverage**.

    Alternatively, right-click the test suite file in the project explorer and select **Run MUnit
    Test with Coverage**.

## Best Practices for MUnit Testing

Follow these best practices to create maintainable and effective MUnit tests:

- **Mock external dependencies**: Always mock database connections, HTTP requests to external APIs,
  and file system operations to keep tests fast and reliable.

- **Test one behavior per test case**: Each test should validate a single scenario (success path,
  specific error condition, and so on).

- **Use descriptive test names**: Names like `get-flight-by-valid-code-returns-200` clearly indicate
  what the test validates.

- **Maintain test data separately**: Consider storing sample payloads in separate files in
  `src/test/resources` for complex data structures.

- **Run tests frequently**: Execute tests after each significant change to catch issues early.

- **Aim for high coverage**: Target at least 80% code coverage, ensuring all critical paths are
  tested.

- **Test error scenarios**: Don’t just test the happy path — validate that your error handlers work
  correctly too.

## Troubleshoot Common MUnit Issues

When creating and running MUnit tests, you may encounter issues related to test execution, mocking,
or runtime configuration. These are some common problems and their solutions to help you resolve
test failures.

### Test Timeout Errors

If tests fail with timeout errors:

- Increase the timeout value in your MUnit configuration.

- Check for infinite loops or blocking operations in your flows.

- Ensure mocked components return responses quickly.

### Mock Not Applied

If mocks aren’t being applied:

- Verify that the name of the component the mock targets exactly matches the name of the component
  in your flow. For example, the mock must target the Database Select named **All Flights**. Even a
  small difference, such as a missing space or different capitalization, prevents the mock from
  being applied.

- Check that the mock targets the right type of component. For example, use a Database Select mock
  for a Database Select operation.

- Ensure the mock is in the **Behavior** section of the test, so it is set up before the
  **Execution** section runs.

### Assertion Failures

When assertions fail:

- Review the expected vs. actual values in the test output.

- Add Logger components to see intermediate payload transformations.

- Use debug mode to inspect the actual payload structure at the validation point.

[Debug the American Flights API](https://docs.mulesoft.com/anypoint-code-builder/tut-flights-debug-api)
[Deploy the American Flights API to CloudHub 2.0](https://docs.mulesoft.com/anypoint-code-builder/tut-flights-deploy-api)
