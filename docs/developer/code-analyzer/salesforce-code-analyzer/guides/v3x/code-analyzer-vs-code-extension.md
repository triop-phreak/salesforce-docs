---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8d49feda226676e60250ce4b00fe8d4c7ab6aebafaa87171efa8d8a6fe182b6
title: Use the VS Code Extension to Analyze Your Code (Retired)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/code-analyzer/salesforce-code-analyzer/guides/v3x/code-analyzer-vs-code-extension.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/code-analyzer-vs-code-extension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fc6d1e91d15437cd8de2ace165c68278c364c92422b919c249dc064221086ae
products:
  - Salesforce Platform
---
# Use the VS Code Extension to Analyze Your Code (Retired)

The Salesforce Code Analyzer Visual Studio (VS) Code Extension integrates many of Code Analyzer’s most useful features into VS Code, so you can run them easily with clicks instead of with terminal commands.

## About the Code Analyzer VS Code Extension

Use Code Analyzer to scan your code using these static analyzers, also known as rule engines:

- [PMD rule engine](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/engines/pmd-engine.md). The VS Code extension also supports the `pmd-appexchange` custom PMD variant, although it's not enabled by default. [Enable it with a setting](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/code-analyzer-vs-code-extension.md#use-settings-to-customize-how-code-analyzer-works).
- [RetireJS](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/engines/retirejs-engine.md)
- [ESLint](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/engines/eslint-engine.md)
- [Salesforce Graph Engine](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/engines/salesforce-graph-engine.md) (Generally Available rules only)

## System Requirements

The Salesforce Code Analyzer VS Code Extension is included in the Salesforce for VS Code expanded pack. The Code Analyzer VS Code extension also relies on Salesforce CLI. To ensure that all these moving parts work together, make sure you adhere to these minimum system requirements:

- Visual Studio Code: Version 1.82.0 or later.
- Java Platform, Standard Edition Development Kit (JDK): Versions 11, 17, or 21.
- Salesforce CLI: Version 2.0.2 or later.

## Install and Configure Code Analyzer VS Code Extension

1. Install [Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm).
1. Install the [Salesforce Extensions for Visual Studio Code (Expanded)](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode-expanded) extension pack.

   This extension pack installs tools for developing on Salesforce Platform, including the Code Analyzer VS Code extension. The extension also installs the required Salesforce Code Analyzer CLI plugin (`@salesforce/sfdx-scanner`) using this CLI command:

   ```bash
   sf plugins install @salesforce/sfdx-scanner
   ```

1. (Optional) Specify the engines you want to use in your code scans. VS Code is configured to run a default set of engines, but you can specify more. To learn how to specify the engines, and other settings, see [Use Settings to Customize How Code Analyzer Works](#use-settings-to-customize-how-code-analyzer-works).

**tip:** You can also install the [Code Analyzer VS Code extension](https://marketplace.visualstudio.com/items?itemName=salesforce.sfdx-code-analyzer-vscode) on its own if you prefer not to install the full Salesforce expanded pack.

## Launch Code Analyzer and Scan Your Code

Follow these general steps to scan your code; see subsections for details about specific steps.

1. Open your project in VS Code.
2. [Scan your code with Code Analyzer using the RetireJS, PMD, and ESLint engines.](#scan-your-code-using-retirejs-pmd-and-eslint-engines)
3. [Update your code based on the findings.](#address-your-code-analyzer-results-and-rescan-your-code)
4. Rescan your code to ensure you addressed all the issues; iterate as needed.
5. [Scan individual methods within your code with Code Analyzer Graph Engine path-based analysis.](#scan-your-code-using-salesforce-graph-engine)
6. [Update your code based on the findings.](#address-your-graph-engine-results-and-rescan-your-code)
7. Rescan your code with Graph Engine as needed.
8. If you’re listing a managed package on AppExchange, see [Produce Code Analyzer Reports for AppExchange Security Review](#produce-code-analyzer-reports-for-appexchange-security-review).

### Scan Your Code Using RetireJS, PMD, and ESLint Engines

To perform a Code Analyzer scan of selected files or folders, complete these steps.

- To scan selected files or folders:

  1. Select a group of files or folders.
  2. Right-click in the VS Code Explorer and then select **SFDX: Scan Selected Files or Folders with Code Analyzer**.

- To perform a Code Analyzer scan of a single code file:

  1. Open a code file in the VS Code editor.
  2. From the VS Code Command Palette, select **SFDX: Scan Current File with Code Analyzer**.
  3. Alternatively, right-click in the VS Code editor and select **SFDX: Scan Current File with Code Analyzer**.

The progress bar notifies you that the scan of your current file is active.

![The VS Code progress bar showing a message that Code Analyzer is analyzing targets.](https://developer.salesforce.com/media/salesforce-code-analyzer/AnalyzingTargets.png)

After your scan is complete, note how many files were scanned and how many violations were produced.

![The VS Code progress bar showing a message that the scan is complete, and 1 file was analyzed and 1 violation was found in one file.](https://developer.salesforce.com/media/salesforce-code-analyzer/CodeAnalyzerViolationsProgressBar.png)

### Address Your Code Analyzer Results and Rescan Your Code

When your scan is complete, click the scan summary in the progress bar (1). You see a scrollable list of violations that Code Analyzer found (2).

![Sample Salesforce Code Analyzer scan results](https://developer.salesforce.com/media/salesforce-code-analyzer/ScanSummary.png)

Each violation message indicates the violation severity and details about the violation found, using this pattern: `SevX: [Violation message]`. For example:

`Sev3. Validate CRUD permission before SOQL/DML operation or enforce user mode. (PMD via Code Analyzer)`

To address the violations found and rescan your code:

1. Scroll through the results that Code Analyzer found.
2. Update your code directly in VS Code.
3. When your edits are complete, rescan your code, using your preferred method.

### Scan Your Code Using Salesforce Graph Engine

You can perform a Graph Engine path-based analysis on a single method or a full project.

- To scan a method:

  1. Open a file in the VS Code Editor.
  2. Right-click on the method that you want to scan.
  3. Select **SFDX: Scan Selected Method with Graph Engine Path-Based Analysis**.

- To scan your project:

  1. Open your project in the VS Code Editor.
  2. From the VS Code Command Palette, select **SFDX: Scan Project with Graph Engine Path-Based Analysis**.

The progress bar notifies you that the scan of your current file is active.

![The VS Code progress bar displaying a Running Graph Engine analysis notification.](https://developer.salesforce.com/media/salesforce-code-analyzer/GraphEngineRunningAnalysis.png)

### Address Your Graph Engine Results and Rescan Your Code

When your scan is complete, a new tab opens with an HTML display of the violations found.

![A sample Salesforce Graph Engine pop-up window with an html list of violations found](https://developer.salesforce.com/media/salesforce-code-analyzer/GraphEngineResults.png)

Each violation message reveals the violation severity and details about the violation.

**Examples**:

- ```
  Multiple expensive schema lookups are invoked. `[Schema.describeSObjects at AuraEnabledFls:27]`
  ```

- ```
  A database operation occurred inside a loop. `[%s at %s:%d]`
  ```

To address the violations found and to rescan your code, complete these steps.

1. On the VS Code tab with your Graph Engine results, review the violations that Graph Engine found.
2. On the VS Code tab with your code file open, update your code.
3. When your edits are complete, rescan your code.

## Tips While Running a Scan

Here are a few tips that can help you as you scan your code.

### Use a Quick Fix to Suppress a Code Analyzer PMD Violation

After you scan your code with Code Analyzer, there can be situations where you want to suppress a PMD violation that was identified. You can suppress violations on a line of code or the entire class.

To use a quick fix to suppress a PMD violation, complete these steps.

1. Hover over the identified problem.
2. In the window that opens, click **Quick Fix**.
3. Click **Suppress violations on this line** or **Suppress violations on this class** as needed.

### Clear Violations From a File

After you've run a scan, you sometimes want to clear the violations that appear in your file and start again. No problem! Simply right-click in the VS Code editor while viewing the file and select **SFDX: Clear Code Analyzer violations from current file**. You can also select the command from the Explorer view and clear violations in multiple selected files or a folder.

### Cancel a Graph Engine Analysis

Depending on the size of your Apex class or your project, a Graph Engine analysis can take a long time. To cancel a running Salesforce Graph Engine analysis without waiting for it to finish, complete these steps:

1. Click the **Running Graph Engine analysis** message in the VS Code progress bar:

   ![The VS Code progress bar displaying a Running Graph Engine analysis notification.](https://developer.salesforce.com/media/salesforce-code-analyzer/GraphEngineRunningAnalysis.png)

2. Click **Cancel** in the notification that pops up.

   ![VS Code notification for graph engine analysis showing the cancel button.](https://developer.salesforce.com/media/salesforce-code-analyzer/graph-engine-cancel.png)

### Run a Partial Graph Engine Analysis of Your Project

Full Salesforce Graph Engine analyses of your project can take a while to complete. After you run a full scan and fix some violations in a few files, it's often quicker to then run a partial scan on just the code that you changed.

1. Enable the **Code Analyzer > Partial Salesforce Graph Engine Scans** setting. See [Use Settings to Customize How Code Analyzer Works](#use-settings-to-customize-how-code-analyzer-works).
2. Scan your project using a full Graph Engine analysis.
3. After you address any violations, rescan your project, and then chose whether you want to run a partial or full scan. The partial scan analyzes only the files you changed since the previous scan; the full scan analyzes all the files in your project.

**important:** If a partial scan completes with no violations, remember that you might still have violations in the code that you didn't change since the previous scan. If necessary, rescan the project and opt to run a full scan again to get the complete list of violations.

## Use Settings to Customize How Code Analyzer Works

As with most VS Code extensions, you can customize how Code Analyzer works by updating the associated settings. Examples of these settings include:

- Specify the engines you want to use in your code scans.
- Configure Code Analyzer to automatically scan your code when you open or save a file.
- Replace the default PMD configuration file with your own custom file; be sure you specify the absolute path to the file.
- Suppress warning violations in the Salesforce Graph Engine.
- Specify the category of rules to run.
- Normalize the severity across all engines.

The names of Code Analyzer settings all start with `Code Analyzer >`. Here's how to find them:

1. Open the VS Code Settings tab (Code > Settings > Settings).
2. Enter `Code Analyzer` in the search box, and then click **Salesforce Code Analyzer** under **Extensions**.
3. To specify engines for the current project, click the **Workspace** tab, or click **User** for all projects.
4. Update the settings as needed. The setting descriptions provide the default and possible values when appropriate.
5. From the Command Palette, run **Developer: Reload Window**.

## Produce Code Analyzer Reports for AppExchange Security Review

If you're an AppExchange partner and plan to list a managed package on AppExchange, the package must undergo and pass security review. Part of the security review process is scanning your code with Code Analyzer and uploading the scan reports.

First run Code Analyzer using the VS Code extension and update your code as needed. Then, to produce the required scan reports for your AppExchange listing, you must run Code Analyzer using the CLI commands, either using VS Code's integrated terminal or in a standalone terminal or command window. Attach your scan reports to your submission in the AppExchange Security Review Wizard. See [Scan Your Solution with Salesforce Code Analyzer](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/security_review_code_analyzer_scan.htm) for details.

## Get ApexGuru Insights in Code Analyzer (Pilot)

ApexGuru uses AI and machine learning to detect and help you fix performance-related problems in your code. ApexGuru's automated code optimization features are directly integrated into the Code Analyzer VS Code extension. See [ApexGuru Insights](https://help.salesforce.com/s/articleView?id=xcloud.apexguru_overview.htm).

**note:** The ApexGuru integration with the Code Analyzer VS Code extension is a pilot service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot service is at the Customer's sole discretion.

The feature is available to customers that have Scale Center enabled in their production environments. If you want to nominate yourself to participate in this pilot, follow this [link](http://sfdc.co/ApexGuruIDEPilot).
