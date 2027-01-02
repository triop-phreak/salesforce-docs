---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71fdc2be8ac2f4cf63e78dba2479dfb12da12012c9f5ad9670daee6a21f0199b
title: Debug Jest Tests Using VS Code Advanced Configuration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/testing/unit-testing-using-jest-advanced.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/unit-testing-using-jest-advanced.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19aed568747f68c16add65a5a41e1271a2b0c2bb0e474bd2247be925fd3767f3
products:
  - Salesforce Platform
---
# Debug Jest Tests Using VS Code Advanced Configuration

VS Code lets you configure how you want to run your Jest tests in debug mode.

To use the advanced configuration:

1.  Generate the launch configuration file.

    1.  In the [Run view](https://code.visualstudio.com/docs/editor/debugging#_run-view), click the **create a launch.json file** link.

        ![Generate a launch.json file from the Run and Debug tab](https://developer.salesforce.com/media/unit_test_debug_customize.png)

    2.  In the dropdown that appears, select **Node.js**, which creates a `launch.json` file for you. Replace the content of `launch.json` with the configuration shown in [Debugging in Visual Studio Code](https://github.com/salesforce/sfdx-lwc-jest#debugging-in-visual-studio-code) in the sfdx-lwc-jest repository.

        **note:** The configuration is different for Mac and Windows users. Follow the directions in the sfdx-lwc-jest repository to find the configuration for your operating system.

        To customize your launch configuration for different debuggers and debugging scenarios, use [VS Code's `launch.json` attributes](https://code.visualstudio.com/docs/editor/debugging#_launchjson-attributes).

2.  Add a Jest configuration file `jest.config.js` at the root of your Salesforce DX project. In this file, include the configuration code available at [Overriding Jest Config](https://github.com/salesforce/sfdx-lwc-jest#overriding-jest-config) in the sfdx-lwc-jest repository. The configuration code looks like this.

    ```javascript
    const { jestConfig } = require("@salesforce/sfdx-lwc-jest/config");
    module.exports = {
      ...jestConfig,
      // add any custom configurations here
    };
    ```

3.  Add `debugger` statements in your test code and component's JavaScript file.

    **note:** When debugging using the advanced configuration in VS Code, adding breakpoints isn't supported. The line number to which you add a breakpoint doesn’t match the line number in the compiled file. Use the `debugger` statement instead.

4.  Launch the configuration file. Go to the [Run view](https://code.visualstudio.com/docs/editor/debugging#_run-view). Select the **Debug Jest Tests** configuration and click Start Debugging (![Start debugging icon](https://developer.salesforce.com/media/unit_test_debug_run.png)).

    This command runs all the tests in your project by default, stopping in all the debugger statements you added in your test code and component's JavaScript file. You can view the execution output in the VS Code terminal, and use the debug features in VS Code, such as inspecting the variables using the Debug Console.


**tip:** For information about troubleshooting Jest issues, see [`jestjs.io/docs/en/troubleshooting`](https://jestjs.io/docs/troubleshooting).
