---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1cba535e075840a67b42a3c1266d6c244e736ae6782f0f40c67fe15862367767
title: MUnit Test Structure Fundamentals
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/munit/latest/munit-test-concept.md
canonical_url: https://docs.mulesoft.com/munit/latest/munit-test-concept
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 02a104568ee4a45d1c0caca9f015d6114383d30d0f0c52a2b61231fc261ad763
description: MuleSoft Documentation Site
products:
  - MUnit
release: "3.7"
latest: true
---
---
product: MUnit
version: 3.7
is-latest-version: true
---

# MUnit Test Structure Fundamentals

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

![logo acb active](/mulesoft/current/en-us/_/img/icons/anypoint-code-builder.svg "Anypoint Code Builder")Anypoint Code
Builder

![logo studio active](/mulesoft/current/en-us/_/img/icons/studio.svg "Anypoint Studio")Anypoint Studio

An MUnit test suite is an XML file that contains MUnit tests organized into behavior, execution, and
validation scopes. Use test suite files in the src/test/munit directory to define, configure, and
run automated tests against your Mule application flows.

## MUnit Test Suite

The base file in MUnit is the test suite file, an XML file located in the `src/test/munit` directory
of your Mule application project. You can use multiple MUnit test suite files. Each MUnit test suite
file is a collection of MUnit tests and runs independently from other MUnit test suites.

An MUnit test suite can contain any combination of the following components:

- Before/After Suites

- Before/After Tests

- MUnit tests

Each MUnit test suite is similar to a Mule configuration file. You can use several of the Mule
top-level elements such as flow, sub-flow, and scripts.

### MUnit Configuration

The MUnit configuration element (`munit:config`) identifies a Mule configuration file as an MUnit
suite file:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<mule xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
	xmlns:munit="http://www.mulesoft.org/schema/mule/munit" xmlns:munit-tools="http://www.mulesoft.org/schema/mule/munit-tools"
	xmlns="http://www.mulesoft.org/schema/mule/core"
	xsi:schemaLocation="
		http://www.mulesoft.org/schema/mule/core http://www.mulesoft.org/schema/mule/core/current/mule.xsd
		http://www.mulesoft.org/schema/mule/munit http://www.mulesoft.org/schema/mule/munit/current/mule-munit.xsd
		http://www.mulesoft.org/schema/mule/munit-tools  http://www.mulesoft.org/schema/mule/munit-tools/current/mule-munit-tools.xsd">

	<munit:config name="An MUnit Suite" />

	<!-- Tests -->

</mule>
```

#### Ignore a Suite

To ignore a whole suite from running, you can use the `ignore` attribute of the configuration:

```xml
<munit:config name="A MUnit Suite" ignore="true"/>
```

#### Minimum Mule Version

Specify the minimum required Mule version to run a test suite by defining the `minMuleVersion`
attribute of the configuration:

```xml
<munit:config name="A MUnit Suite" minMuleVersion="4.1.4"/>
```

## MUnit Test

An MUnit test is the basic processor of an MUnit test suite and it represents the scenario to test.

Three optional scopes divide MUnit tests:

<table><colgroup><col> <col></colgroup><thead><tr><th>Scope</th><th>Description</th></tr></thead><tbody><tr><td><p>Behavior</p></td><td><p>The behavior scope sets all the preconditions before executing the test logic.</p></td></tr><tr><td><p>Execution</p></td><td><p>The execution scope contains the testing logic which waits for all processes to finish before executing the next scope.</p></td></tr><tr><td><p>Validation</p></td><td><p>The validation scope contains all the validations for the results of the execution scope.</p></td></tr></tbody></table>

```xml
<munit:test name="exampleTest" description="Test to verify scenario 1">>

     <munit:behavior>
         <!-- Processors to set preconditions for the test -->
     </munit:behavior>

     <munit:execution>
         <flow-ref name="exampleFlow"/>
     </munit:execution>

     <munit:validation>
         <!-- Processors to validate result -->
     </munit:validation>
 </munit:test>
```

![munit-test](/mulesoft/current/en-us/munit/latest/_images/munit-test-concept-9c736.png)

Figure 1. A Studio representation of the MUnit Test

### MUnit Test Reference

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><code>name</code></p></td><td><p>Defines the name of the test. The name must be unique in the test suite.<br>This attribute is mandatory.</p></td></tr><tr><td><p><code>description</code></p></td><td><p>Describes the scenario to test.</p></td></tr><tr><td><p><code>ignore</code></p></td><td><p>Defines if the test must be ignored. If not present, the test isn’t ignored.</p></td></tr><tr><td><p><code>tags</code></p></td><td><p>Comma-separated list of tags to assign to the test.</p></td></tr><tr><td><p><code>expectedErrorType</code></p></td><td><p>Defines the error Type to receive after executing the test.</p></td></tr><tr><td><p><code>expectedException</code></p></td><td><p>Defines the exception to receive after executing the test.</p></td></tr><tr><td><p><code>expectedErrorDescription</code></p></td><td><p>Defines the error description to receive after executing the test.</p></td></tr><tr><td><p><code>timeOut</code></p></td><td><p>Defines the maximum time in milliseconds that the test can run before failing.</p></td></tr></tbody></table>

#### MUnit Test Description Attribute

MUnit tests require a description. The description must be useful and representative of the tested
scenario. This description shows in the test console before running the test, and also in the
reports. The more representative the description, the easier it is to read and troubleshoot
failures.

#### Ignore a Test

When a test fails or has inconvenient side effects, you can shut it down without commenting out the
code.

To ignore a test, add the `ignore` boolean to its definition:

```xml
<munit:test name="my-flow-Test"
      ignore="true"
      description="Test to verify scenario 1">
</munit:test>
```

The default value for the ignore attribute is `false`.

You can also use expressions to ignore a test based on your current Mule version or on your current
operating system:

Ignore a Test Based on the Operating System

```xml
<munit:test name="linux-ignore-test" ignore="#[Munit::osEqualTo('Mac OS X')]">
```

Ignore a Test Based on Mule Runtime Engine Version

```xml
<munit:test name="mule-version-ignore-test" ignore="#[Munit::muleVersionPriorTo('4.1.4')]">
```

MUnit ignores this test if the Mule version is earlier than `4.1.4`. Other possible functions are
`muleVersionEqualTo` and `muleVersionNewerThan`.

#### Test Timeout Attribute

An MUnit test automatically fails if it takes more than 2 minutes to complete. Use the `timeOut`
attribute to set a custom maximum time --in milliseconds-- that the test can run before failing:

```xml
<munit:test
  name="custom-timeout-test"
  description="This test has a timeout of 10 seconds"
  timeOut="10000" >
  ....
</munit:test>
```

#### Test Tag Attribute

You can tag your tests and choose to run tests under a specific tag. For example:

```xml
<munit:test
  name="exampleTest"
  description="A test that works as an example"
  ignore="true"
  tags="integration,http" >
		…
</munit:test>
```

![Tags field highlighted in Studio.](/mulesoft/current/en-us/munit/latest/_images/munit-test-concept-c2d9f.png)

Figure 2. In Anypoint Studio, you can define tags in the **Tags** field.

#### MUnit Test Expected Error and Exception Attributes

To validate that a flow or sub-flow you’re testing fails and throws a specific error, add the
`expectedErrorType`, `expectException`, and `expectedErrorDescription` attributes as follows:

```xml
<munit:test name="MUnit-test-suite"
  description="A test that works as an example"
  expectedErrorType="RETRY_EXHAUSTED"
  expectedException="java.lang.RuntimeException"
  expectedErrorDescription="retries exhausted">
  ...
</munit:test>
```

![Failure Expectation section highlighted in Studio.](/mulesoft/current/en-us/munit/latest/_images/munit-test-concept-e7280.png)

Figure 3. A visual representation on Anypoint Studio

- The `expectedErrorType` attribute expects an error ID defined in the tested application.  
  This attribute validates that your application throws a defined error type. If you define an
  `errorType` that does not exist in your application, the test doesn’t run.

  ```xml
  <munit:test name="MUnit-test-suite"
    description="Test Error Type"
    expectedErrorType="FTP:ILLEGAL_PATH">
    ...
  </munit:test>
  ```

  This Error Type test expects that an FTP operation throws an `FTP:ILLEGAL_PATH` error.  
  If none of your flows are using an FTP connector, then the error type isn’t defined within your
  application and the test doesn’t run.

  You mustn’t typify `ErrorTypes` that belong to the Mule Runtime. For example, you can define
  `MULE:RETRY_EXHAUSTED` as `RETRY_EXHAUSTED`.

- The attribute `expectException` expects a literal exception class name.  
  You must provide the canonical class name of the exception that you expect. MUnit then validates
  that the underlying cause for the exception thrown is of the same type of the class name you’re
  expecting.

  ```xml
  <munit:test name="testExceptions"
    description="Test Exceptions"
    expectedException="java.lang.RuntimeException">
    ...
  </munit:test>
  ```

  If you define that your test expects an exception and none is thrown, the test fails immediately.

- The attribute `expectedErrorDescription` expects an error description.  
  This attribute validates that your application throws an error and the error has a description
  that is equal to or contains the expected error description. If you define that your test expects
  an error and none is thrown or the error description doesn’t match, the test fails immediately.

  ```xml
  <munit:test name="testExpectedErrorDescription"
    description="Test Expected Error Description Attribute"
    expectedErrorDescription="An error has occurred">
    ...
  </munit:test>
  ```

## Before and After Scopes

As with other testing frameworks, MUnit provides a set of scopes so you can add processing or
actions to run before and after the entire MUnit test or MUnit test suite executes:

- Before and After Suite Scopes.

- Before and After Test Scopes.

The ID field for each component must be unique across all your applications. The before and after
scopes can’t share the same name, nor have the same name as any flow in your application.

See [MUnit Before and After Scopes](https://docs.mulesoft.com/munit/latest/before-after-scopes-reference) reference for additional
information.
