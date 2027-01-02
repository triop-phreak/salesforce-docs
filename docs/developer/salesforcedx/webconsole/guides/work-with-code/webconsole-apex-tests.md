---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d42b9291f17a28f2f851249fd72eccb231224ac41bed2eb09726b813585b66f1
title: Test Apex Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/webconsole/guides/work-with-code/webconsole-apex-tests.md
canonical_url: https://developer.salesforce.com/docs/platform/webconsole/guide/webconsole-apex-tests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ad1c443bf78b424dc91a1e0a8c431835eede1d88f87c3e6636e99d430ff3d36
products:
  - Salesforce Platform
---
# Test Apex Code

Use the Apex extension to run Apex tests and verify your code

## Explore Your Apex Tests

To access the test view, click the beaker icon (![beaker icon](https://developer.salesforce.com/media/shared/beaker-icons-16.png '{"class": "image-icon-sm"}')) in the Activity Bar on the left side of the VS Code editor. If you don’t see this icon, make sure that the project contains a `sfdx-project.json` file in its root directory.

### Run Tests

- Run a test for a single method: Hover over the name of a test method and click the play icon.
- Run tests for all the methods in a class: Hover over the name of a test class and click the play icon.
- Run all tests: Hover over the Apex Tests view and click the play icon.

After you run Apex tests, **SFDX: Re-Run Last Run Apex Test Class** and **SFDX: Re-Run Last Run Apex Test Method** commands appear in the Command Palette.

### View Test Results

- For passing tests, the blue icons next to the classes and methods change to green icons.
- For failing tests, the icons turn red.

To see the details of your test runs, hover over the name of a test class in the Side Bar.
Test results appear in the Output panel.

### Go to Test Class Definitions

To jump to the definition of a test class, a test method that passed, or a method that you haven’t run yet, click its name. If you click the name of a failed test method, you jump to the line where the failure occurred.

### Clear Test Results

To clear the test results, click the refresh icon at the top of the Apex Tests view.

### Refresh Apex Tests View

To reload the Apex Tests view after adding methods or classes, click the refresh icon.
