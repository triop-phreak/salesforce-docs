---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1faf4caa266d28f5297467e5843649897dde9aa98db8f5fc552c8a72a8895e63
title: Scan Your Managed Package with Salesforce Code Analyzer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/security-review-code-analyzer-scan.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-code-analyzer-scan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe007e167d9f15d99f4cd04e6eda9ec4cd4075496a50c5cd3afdea2176519b87
products:
  - AppExchange
---

# Scan Your Managed Package with Salesforce Code Analyzer

As an ISV partner submitting your managed package for security review, you must scan it with the Salesforce Code Analyzer and provide test results in your solution’s AgentExchange Security Review submission. This scan is in addition to the scan that you must complete using the Source Code Scanner, also referred to as the Checkmarx scanner.

## Before You Begin

| User Permissions Needed                                                              |                 |
| ------------------------------------------------------------------------------------ | --------------- |
| To access the Partner Community, Partner Console, and AgentExchange Security Review: | Manage Listings |

**tip:** When you submit your code and scan report to the AgentExchange Security Review, it's not necessary for the scans to be 100% passing. The main requirement is that you run the scans, address all the violations you can fix, re-run the scans, and then submit the report. Some violations, like false positives, may not be fixable. The AgentExchange Security team understands these situations and adjusts their review accordingly.

## Prerequisites

You use Salesforce CLI commands to generate the AgentExchange Security Review. See [Install the Code Analyzer Plugin into Salesforce CLI](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/analyze.html#install-the-code-analyzer-plugin-into-salesforce-cli) to learn how to install the necessary software on your computer.

## Steps

1.  Store your managed package's code locally on your computer. Ensure that the code version matches the package you’re submitting for security review.

2.  In Terminal or your favorite command-line interface, change to the top-level directory of your package's code.

3.  Run this command to scan your code using the required rules. The command generates an HTML report with the results.

    ```nolang
    sf code-analyzer run --rule-selector AppExchange --rule-selector Recommended:Security --output-file CodeAnalyzerReport.html
    ```

    Depending on the complexity of your codebase, the scan of your code can take a few hours.

4.  Fix any issues that Code Analyzer identifies.

5.  Rescan using the same command and save your HTML report file.

6.  [Document](https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-false-positives.md) any false positives.

7.  Upload your clean `CodeAnalyzerReport.html` file to your security-review submission.

8.  If you have false-positive documentation, upload that too.

## Next Steps

If you’re unable to run the Code Analyzer CLI commands successfully, read the [Salesforce Code Analyzer documentation](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/get-started.html). If you still need help, log an issue in the [Salesforce Code Analyzer GitHub repository](https://github.com/forcedotcom/code-analyzer/issues/new/choose), and provide information about the errors that you encountered when generating the scan report for your security-review submission.
