---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8d094a14c9b9c34e6b4b279984d8d44d27fb5cfe8fd1c7af22c070d380d5dda
title: Use the VS Code Extension to Analyze Your Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/code-analyzer/salesforce-code-analyzer/guides/analyze-vscode.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/analyze-vscode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0be1632ff93adad9a5647538c15c814cb6637030c8727d5b6e6a660dd198f8ff
products:
  - Salesforce Platform
---
# Use the VS Code Extension to Analyze Your Code

The Salesforce Code Analyzer Visual Studio Code (VS Code) extension integrates many of Code Analyzer’s most useful features into VS Code, so you can run them easily with clicks instead of terminal CLI commands.

The Code Analyzer VS Code extension is available for installation in the VS Code desktop application. It comes pre-installed in [Agentforce Vibes](https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-overview.html) as a part of the Salesforce Extensions for VS Code Expanded pack.

## Install and Configure Code Analyzer VS Code Extension

You can use the Code Analyzer VS Code Extension in the VS Code desktop application on your local computer or in Agentforce Vibes.

### Install and Configure on Your Local Computer

Before you begin, be sure these minimum system requirements are installed on your computer.

- VS Code: Version 1.90.0 or higher.
- Java: Version 11 or higher. (Required for the PMD, CPD, and Salesforce Graph engines.)
- Python: Version 3.10 or higher. (Required for the Flow Scanner engine.)
- Node.js: Version 18 or higher.

Then follow these steps to update your VS Code desktop application with the Code Analyzer extension and its dependencies.

1. Install [Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm) on your computer.
1. Install the required Salesforce Code Analyzer CLI plugin by running this command in the VS Code terminal:

   ```bash
   sf plugins install @salesforce/plugin-code-analyzer
   ```

1. Install the [Salesforce Extensions for VS Code (Expanded)](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode-expanded) extension pack.

   The expanded extension pack installs tools for developing on Salesforce Platform, including the Code Analyzer VS Code extension.

   **tip:** You can also install the [Code Analyzer VS Code extension](https://marketplace.visualstudio.com/items?itemName=salesforce.sfdx-code-analyzer-vscode) on its own if you prefer not to install the full Salesforce expanded pack.

1. Optionally customize your Code Analyzer configuration by creating a YAML configuration file and putting it in your project root. You can also specify the location of the configuration file with a VS Code setting:
   1. Open VS Code and go to the Settings tab (**Code** > **Settings** > **Settings**) and search for `Code Analyzer`.
   1. Click the **User** tab to change the setting globally or click **Workspace** to change it for just your workspace.
   1. Add the path to a configuration file to the **Code Analyzer: Config File** setting.
      The default Code Analyzer configuration is designed to meet the needs of most users, which is why this step is optional. See [Customize the Configuration](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/config-custom.md) for details.

### Install and Configure on Agentforce Vibes

Before you begin, be sure you set up [Agentforce Vibes](https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-setup.html). Agentforce Vibes comes with almost everything you need, such as VS Code, Salesforce extensions (including the Code Analyzer VS Code extension), Salesforce CLI, Java, and Python. Then follow these steps to finish the install and configuration.

1. Install the required Salesforce Code Analyzer CLI plugin by running this command in the Agentforce Vibes terminal:

   ```bash
   sf plugins install @salesforce/plugin-code-analyzer
   ```

1. Optionally customize your Code Analyzer configuration by creating a YAML configuration file and putting it in your project root. You can also specify the location of the configuration file with a VS Code setting:

   1. Open VS Code and go to the Settings tab (**Code** > **Settings** > **Settings**) and search for `Code Analyzer`.
   1. Click the **User** tab to change the setting globally or click **Workspace** to change it for just your workspace.
   1. Add the path to a configuration file to the **Code Analyzer: Config File** setting.
      The default Code Analyzer configuration is designed to meet the needs of most users, which is why this step is optional. See [Customize the Configuration](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/config-custom.md) for details.

**tip:** The rest of this documentation uses the term _VS Code_ to refer to both the desktop application and Agentforce Vibes.

## Launch Code Analyzer and Scan Your Code

Follow these general steps to scan your code; see subsections for details about specific steps.

1. Open your project in VS Code.
2. [Scan your code with Code Analyzer.](#scan-your-code)
3. [Update your code based on the findings.](#address-your-code-analyzer-results-and-rescan-your-code)
4. Rescan your code to ensure you addressed all the issues; iterate as needed.
5. If you’re listing a managed package on AppExchange, see [Produce Code Analyzer Reports for AppExchange Security Review](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/appexchange.md).

### Scan Your Code

To perform a Code Analyzer scan of selected files or folders, complete these steps.

**To scan selected files or folders:**

1. Select a group of files or folders in the VS Code Explorer.
2. Right-click the files or folders and select **SFDX: Scan Selected Files or Folders with Code Analyzer**.

**To scan a single code file:**

1. Open a code file in the VS Code editor.
2. From the VS Code Command Palette, select **SFDX: Scan Current File with Code Analyzer**.
3. Alternatively, right-click in the VS Code editor and select **SFDX: Scan Current File with Code Analyzer**.

The progress bar notifies you that the scan of your current file is active.

![The VS Code progress bar showing a message that Code Analyzer is analyzing targets.](https://developer.salesforce.com/docs/media/salesforce-code-analyzer/AnalyzingTargets-1.png '{"class": "image-md"}')

After your scan is complete, note how many files were scanned and how many violations were produced.

![The VS Code progress bar showing a message that the scan is complete, and 1 file was analyzed and 4 violations were found in 1 files](https://developer.salesforce.com/docs/media/salesforce-code-analyzer/CodeAnalyzerViolationsProgressBar-1.png '{"class": "image-md"}')

### Address Your Code Analyzer Results and Rescan Your Code

When your scan is complete, click the scan summary in the progress bar (1). You see a scrollable list of violations in the Problems tab that Code Analyzer found (2).

![Sample Salesforce Code Analyzer scan results](https://developer.salesforce.com/docs/media/salesforce-code-analyzer/ScanSummary-1.png)

Each violation message indicates the violation severity and details about the violation found, using this pattern: `SevX: [Violation message]`. For example:

`Sev3. Validate CRUD permission before SOQL/DML operation or enforce user mode. (PMD via Code Analyzer)`

To address the violations found and rescan your code:

1. Scroll through the results that Code Analyzer found.
2. Update and save your code directly in VS Code.
3. When your edits are complete, rescan your code, using your preferred method.

## View Code Fixes and Suggestions for ESLint Violations 

Use Code Analyzer guidance in the VS Code extension to review and address ESLint violations directly in the editor. For applicable violations, you can review fixes in an interactive prompt and accept or reject the proposed changes. Fixes and suggestions aren’t available for every violation. The engine provides code suggestions, but unlike code fixes, suggestions don’t include an automatic fix.

In VS Code, go to **Settings** > **Settings**.

1. Search for Code Analyzer. Enable **Include code fixes for applicable violations** and **Include code suggestions for applicable violations**.

   ![VS Code options to enable fixes and suggestions](https://developer.salesforce.com/docs/media/salesforce-code-analyzer/vscode-fixes-suggestions.png)

2. Open the code file that you want to scan.
3. Open the Command Palette, and select **SFDX: Scan Current File with Code Analyzer**.
4. Hover over a reported violation to view its details.
5. Select the option to fix the violation with Code Analyzer.

   ![Prompt displaying the fixes and suggestions](https://developer.salesforce.com/docs/media/salesforce-code-analyzer/vscode-fixes-suggestions-prompt.png)

6. Review the highlighted changes, and accept or reject them.

## Fix Your Code Using Agentforce Vibes Extension

Using Code Analyzer to identify problems and violations in your code is fantastic, but you can also use Agentforce Vibes to fix them too.

[Agentforce Vibes Extension](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/einstein-overview.html) is a VS Code extension designed to assist with code generation, code completion, and other coding tasks, making the Salesforce development process much smoother. Code Analyzer seamlessly integrates with Agentforce Vibes extension by offering suggested code fixes for a set of PMD violations. You can then choose to accept or reject the code fixes.

1. If you installed the Code Analyzer VS Code extension on its own, rather than as part of the Salesforce expanded extension pack, install the [Agentforce Vibes Extension](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-einstein-gpt). The Salesforce expanded extension pack includes the Agentforce Vibes extension.
1. Open the VS Code Settings tab (**Code** > **Settings** > **Settings**) and ensure that the **Editor: Code Lens** setting is enabled.
1. Scan your code as usual.
1. Hover over the identified PMD violation until a small window opens that displays the violation.

   ![VS Code showing violation window with the Quick Fix option highlighted.](https://developer.salesforce.com/docs/media/salesforce-code-analyzer/a4d-violation.png '{"class": "image-lg"}')

1. Click **Quick Fix**.
1. Click **Fix \<violation\> using Code Analyzer**, where \<violation\> is one of the PMD violations that can be fixed with Code Analyzer.

   The original code that had the problem is crossed out and the new suggested code is shown below it, along with buttons to accept or reject the suggestions.

   ![VS Code with Apex file open in editor with result of Agentforce Vibes quick fix: old code, new suggestion, and buttons to accept or reject suggestion.](https://developer.salesforce.com/docs/media/salesforce-code-analyzer/a4d-quick-fix.png '{"class": "image-lg"}')

1. Click to accept or reject the highlighted suggested deletions and additions.

Examples of PMD violations that you can fix with Agentforce Vibes include some of those in the [ErrorProne](https://pmd.github.io/pmd/pmd_rules_apex.html#error-prone), [Security](https://pmd.github.io/pmd/pmd_rules_apex.html#security), [Best Practices](https://pmd.github.io/pmd/pmd_rules_apex_bestpractices.html), [Code Style](https://pmd.github.io/pmd/pmd_rules_apex_codestyle.html), [Design](https://pmd.github.io/pmd/pmd_rules_apex_design.html), and [Documentation](https://pmd.github.io/pmd/pmd_rules_apex.html#documentation) PMD Apex rules categories. [Here's](https://github.com/forcedotcom/sfdx-code-analyzer-vscode/blob/dev/src/lib/agentforce/supported-rules.ts) the exact list of rule names.

## Specify the Set of Rules to Use in Your Scans

By default, Code Analyzer selects the recommended rules for all available engines when it runs a scan. But you can use a VS Code setting to specify a customized set of rules that you want to run based on engine name, severity level, rule name, or tags.

1. Open the VS Code Settings tab (**Code** > **Settings** > **Settings**) and search for **Code Analyzer: Rule Selectors** setting.
1. Click the **User** tab to change the setting globally or click **Workspace** to change it for just your workspace.
1. Add your rule selectors to the text box. The default value is `Recommended`.

   ![Rule Selectors setting showing a value of "pmd:Security, eslint:3"](https://developer.salesforce.com/docs/media/salesforce-code-analyzer/RuleSelectors.png '{"class": "image-lg"}')

   Here are some other sample values:

   - `Recommended:Security,Recommended:Performance` : Selects the recommended security and performance rules for all engines.
   - `pmd:Security` : Selects only the security rules for the PMD engine.
   - `eslint:Recommended:ErrorProne:2` : Selects the recommended ESLint rules that also have the tag `ErrorProne` and a high severity level (2).

   This setting is the VS Code equivalent of the `--rule-selector` CLI command flag; for more information and examples, see [Use CLI Commands to Analyze Your Code](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/analyze.md).

1. From the Command Palette, run **Developer: Reload Window**.

## Customize Violation Severity Levels

By default, Code Analyzer displays all violations as warnings in the VS Code editor. You can customize how violations of different severities (1 through 5) appear in the editor to suit your team's workflow.

For example, you can configure critical Severity 1 and Severity 2 violations to appear as Errors (red squiggles) that demand immediate attention. Then set lower priority violations (Severity 4 or 5) to Info (subtle blue indicators).

To map Code Analyzer severities to VS Code diagnostic levels:

1.  Open **Settings** and search for Code Analyzer Severity.
2.  Locate the five settings corresponding to the severity levels:
    - Code Analyzer: Severity 1
    - Code Analyzer: Severity 2
    - Code Analyzer: Severity 3
    - Code Analyzer: Severity 4
    - Code Analyzer: Severity 5
3.  Click the **User** tab to change the setting globally or click **Workspace** to change it for only your current project.
4.  For each severity level, select a diagnostic display option from the dropdown menu:

    - **Error**: Displays as a red squiggle. (Recommended for critical issues)
    - **Warning**: Displays as a yellow squiggle. (Default)
    - **Info**: Displays as a blue underline/indicator.

    **Note:** If you don't change these settings, all violations continue to appear as warning.

## Suppress Code Analyzer PMD Violations

After you scan your code with Code Analyzer, there can be situations where you want to suppress a PMD violation that was identified. You can suppress violations on a line of code or the entire class.

To use a quick fix to suppress a PMD violation, complete these steps.

1. Hover over the identified problem.
2. In the window that opens, click **Quick Fix**.
3. Click **Suppress all PMD violations on this line** or **Suppress \<RuleName> on this class** as needed, where `<RuleName>` refers to the name of the rule associated with the violation, such as `ApexDoc`.

## Clear All Violations From a File

After you've run a scan, you sometimes want to clear the violations that appear in your file and start again.

1. In the VS Code editor while viewing the file, right-click and select **SFDX: Clear Code Analyzer Violations from Current File**.
1. To clear violations in multiple files or folders, select them from the Explorer view, right-click and select **SFDX: Clear Code Analyzer Violations from Selected Files or Folders**.

## Configure an Automatic Scan When You Open or Save Files

Use VS Code settings to configure Code Analyzer to automatically scan your code when you open or save a file.

1. Open the VS Code Settings tab (**Code** > **Settings** > **Settings**) and search for `Code Analyzer`.
1. Click the **User** tab to change the setting globally or click **Workspace** to change it for just your workspace.
1. Click **Code Analyzer: Analyze on Open** and **Code Analyzer:Analyze on Save** as needed.

   The text box associated with each setting initially contains the comma-separated list of default extensions for Salesforce files (`.cls,.js,.apex,.trigger,.ts,.xml`). If you want Code Analyzer to scan other types of files, update the list with their extensions, such as `.txt,.html`.

1. From the Command Palette, run **Developer: Reload Window**.

## Scan Your Apex Code for Performance Issues Using ApexGuru

[ApexGuru](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_overview.htm&type=5) is a Salesforce feature that uses AI and machine learning to detect and help you fix performance-related problems in your Apex code. ApexGuru's automated code optimization features are directly integrated into the Code Analyzer VS Code extension.

Unlike other Code Analyzer features, the ApexGuru integration requires that you authorize a Salesforce org in which ApexGuru has been activated.

To analyze your code with ApexGuru, complete these steps.

1. Ensure that your org supports ApexGuru and that it's activated. See [ApexGuru Insights](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_overview.htm).
2. In VS Code, authorize your org:

   1. From the command palette, run the **SFDX: Authorize an Org** command.
   1. Select the way you log in to org.

      For example, if you log in to your org using the default URL in your DX project file (usually `https://login.salesforce.com`), then select **Project Default**. If your org is a sandbox, then select **Sandbox**.

   1. Enter an alias for your org, such as `apexguru`.
   1. In the browser that opens, log in to your org using your Salesforce credentials.
   1. When you get the **Authentication Successful** message in the browser, your org was successfully authorized for VS Code and you can close the browser window.

3. In VS Code, right-click an Apex `.cls` file and select the **SFDX: Scan Selected File for Performance Issues With ApexGuru** command.

   You can scan only one file at a time with ApexGuru, so the command doesn't show up when you right-click a folder. If you select multiple files and then right-click, only the first file is scanned.

   The progress bar shows the ApexGuru scan running, and then displays how many violations it found.

   ![The VS Code progress bar showing a message that Code Analyzer is using ApexGuru to analyze the Apex file.](https://developer.salesforce.com/docs/media/salesforce-code-analyzer/apex-guru-running.png '{"class": "image-sm"}')

   **tip:** If you don't see the **SFDX: Scan Selected File for Performance Issues With ApexGuru** command, then your org doesn't support ApexGuru, it isn't activated in your org, or you didn't authorize the org correctly. See the previous two steps.

4. If any ApexGuru violations are discovered, they appear underlined in the document and in the `PROBLEMS` tab. Hover over the identified violation until a small window opens that displays more information about the violation. The window includes an explanation of the violation, and may also contain suggested code that you can copy and paste into your Apex `.cls` file to resolve the violation.

   ![VS Code showing violation window with suggested code change from ApexGuru highlighted.](https://developer.salesforce.com/docs/media/salesforce-code-analyzer/apex-guru-violation.png '{"class": "image-lg"}')
