---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 170416c7894e8d34ac98a05287de8937a0163baed59c9f67d73571afa04bd4f5
title: Debug Jest Tests for Lightning Web Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/testing/unit-testing-using-jest-debug-tests.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/unit-testing-using-jest-debug-tests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83d6e626d1c012f5f521562255ed7abbaa7bd14fb37a1e47ead43ce482c197eb
products:
  - Salesforce Platform
---
# Debug Jest Tests for Lightning Web Components

VS Code provides tools to help you debug Jest tests efficiently. Use the Salesforce Extension Pack, Chrome DevTools, or the VS Code debugger advanced configuration, depending on your testing requirements.

## Debug Tests Using the Salesforce Extension Pack

[Salesforce Extensions for Visual Studio Code](https://developer.salesforce.com/tools/vscode/en/getting-started/install) provides an LWC Tests sidebar for you to run tests easily. You can run one test case, all the test cases in one file, or all the tests for your project. For more information, see the [overview of capabilities in the LWC Tests sidebar.](https://developer.salesforce.com/tools/vscode/en/lwc/testing).

To debug your test, add breakpoints in the test.

![Add breakpoints and debug your Jest test](https://developer.salesforce.com/media/unit_test_debug_breakpoint.png '{"class": "image-md"}')

For example, if you want to make sure that an event is dispatched correctly, click the line number (1) that contains your `dispatchEvent()` method. You can also add a breakpoint on your event handler in the component's JavaScript file to observe when the event handler is fired.

After adding breakpoints, click Debug Test (2). This link runs the command: `node --inspect-brk node_modules/.bin/jest --runInBand`.

**tip:** See `helloConditionalRendering.test.js` in the [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repository.

Display information related to running and debugging in the [Run view](https://code.visualstudio.com/docs/editor/debugging#_run-view).

![Run and debug your tests and inspect the elements in the debug console](https://developer.salesforce.com/media/unit_test_debug_panels.png '{"class": "image-md"}')

To open the Run view, click Run and Debug (1), where you can watch your expressions (2), and use the debug toolbar (3) to step through the test execution. In the Debug Console (4), you can inspect the element at the point of the test execution.

Click Continue on the [debug toolbar](https://code.visualstudio.com/docs/editor/debugging#_debug-actions) (3) to step through your breakpoints. Your test finishes successfully if you don't receive an error. View any test execution output in the VS Code terminal.


**tip:** See [Run, Debug or Watch Jest Tests from Within a File](https://developer.salesforce.com/tools/vscode/en/lwc/testing#run-debug-or-watch-jest-tests-from-within-a-file) for more debugging techniques.

## Debug Tests Using Chrome DevTools

While the Salesforce Extension Pack enables you to debug your Jest tests from within VS Code, [Chrome DevTools](https://developer.chrome.com/docs/devtools/) offers you comprehensive diagnostics features for web development.

To run all the tests in your project in debug mode, enter this command in the VS Code terminal.

```bash
npm run test:unit:debug
```

This command calls `sfdx-lwc-jest --debug`, which then runs `node --inspect-brk node_modules/.bin/jest --runInBand`.

**note:** We recommend that you use the `npm run test:unit:debug` command since `sfdx-lwc-jest` is resolved as a node dependency and isn't accessible on the command line.

To run a single test in debug mode, enter this command, where `testName` is the name of the test you want to debug.

```bash
npm run test:unit:debug -- testName
```

Next, open a Chrome browser and go to `chrome://inspect`. The Remote Target section lists all the node processes running in your system in debug mode.

![Launch Chrome Developer Tools to debug your tests](https://developer.salesforce.com/media/unit_test_debug_chrome.png '{"class": "image-md"}')

To open the DevTools window, click the **inspect** link under the Jest test listed in the Remote Target section.

The DevTools Sources panel enables you to debug your tests. First, add a `debugger` statement in your test code in VS Code.

**note:** The Chrome inspector doesn't step through the breakpoints you specify in VS Code in the previous section. Use the `debugger` statement in your test instead.

To resume test execution, click the Resume script execution (![Resume icon](https://developer.salesforce.com/media/unit_test_debug_resume.png)) button in DevTools. The test displays your test code and stops at the `debugger` statement you added, as shown on line 36 of the compiled code. You can then add breakpoints in the Sources panel, as shown on line 37 in this screenshot.

![Add breakpoints in the DevTools window](https://developer.salesforce.com/media/unit_test_debug_devtools.png '{"class": "image-md"}')

**tip:** See [Debug JavaScript](https://developer.chrome.com/docs/devtools/javascript/) for more debugging techniques using Chrome DevTools.

If you require more control on how to run your Jest tests in debug mode, consider [using the VS Code advanced configuration](https://developer.salesforce.com/docs/platform/lwc/testing/unit-testing-using-jest-advanced.md).

