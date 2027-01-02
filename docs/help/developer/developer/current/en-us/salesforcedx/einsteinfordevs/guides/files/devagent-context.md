---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddf83f2a550cb0f3017f5d1fd968ebaff21018f85054d6761423da1835fc1ae0
title: Agentforce Vibes Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/einsteinfordevs/guides/files/devagent-context.md
canonical_url: https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/devagent-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec93b186738060b47eec59e76599f875daa34d3f20bfeffb718b8290fd407027
---
# Agentforce Vibes Context

Context is one of Agentforce Vibes' most important features, letting you bring information into your Salesforce development conversations. Instead of copying and pasting code, errors, or docs, you can reference them directly so Agentforce has the full project context. Your Salesforce development becomes more efficient and effective when you can seamlessly bring in external context. The combination of multiple context types gives Agentforce the complete picture it needs to provide targeted and accurate solutions for your Salesforce development challenges.

When you work with Agentforce Vibes, you can reference URLs, files, folders, problems, terminal output, Git changes, and even Salesforce sObjects directly in your conversations. Just click `@` in the chat interface. You can also drag and drop image files into the chat. This transforms how you interact with Agentforce by providing complete context without manual copying and pasting.

You can also upload files or images directly in chat. This is called multimodal context and is available **only** on `Pro` models. Agentforce Vibes converts image-based formats to base64 and embeds text-based files directly into the user prompt. Supported file types include image-based `png`, `jpeg/jpg`, and text-based `xml`, `json`, `txt`, `log`, `md`, `docx`, `ipynb`, `pdf`, `xlsx`, and `csv`. There's a 20 MB per file limit for text-based file formats. Image limits are 10 files per task, with a maximum total size of 15 MB across all images in the task.

**Available Context Types**

| Context Type             | Usage                                  | What Agentforce Vibes Sees                                                        |
| ------------------------ | -------------------------------------- | --------------------------------------------------------------------------------- |
| **URL Context**          | Reference web content.                 | Complete web page content for documentation or issues.                            |
| **Problem Context**      | Show all errors and warning.           | Complete list with file locations and error messages.                             |
| **Terminal Context**     | Share recent terminal output.          | Complete output with formatting preserved.                                        |
| **Git Context**          | Reference changes or commits.          | Complete diff, commit message, and relevant information.                          |
| **Upload File or Image** | Reference attached file or image.      | Full file content or image data with relevant context. Available on `Pro` models. |
| **SObject Context**      | Reference selected SObject.            | Abbreviated JSON for selected SObject metadata.                                   |
| **Folder Context**       | Reference entire directories.          | Folder structure and all file contents.                                           |
| **File Context**         | Reference any files in your workspace. | Complete file content, imports, and surrounding context.                          |

**Key benefits**

- Reference content directly without manual copying.
- Agentforce Vibes sees complete context, including related code.
- Terminal output and error messages keep their formatting.
- Combine multiple context types for complete understanding.

## Why Context Matters

Context transforms how you interact with Agentforce Vibes by enabling complex Salesforce development workflows. Instead of describing problems or manually copying code snippets, you can combine multiple context types to give Agentforce Vibes the full picture.

## User-Specified Context Selection

You can add any selection in the editor as a context. Right-click your selection and select **Agentforce: Add to Context** from the context menu, or use the command palette.

## Salesforce-Specific Context Examples

Imagine you're troubleshooting discount logic that spans multiple Apex classes. The implementation calculates opportunity discounts based on various business rules, but the logic isn't working as expected because some opportunities aren't receiving the correct discounts.

You Ask Agentforce Vibes a general question:
"_Why isn't my discount logic working on opportunities?_"

Without context, Agentforce can offer only broad suggestions. However, to get more targeted help, you can add two Apex classes as context:

- `OpportunityDiscountCalculator.cls`
- `DiscountHelper.cls`

Then, you can refine your question:
"_My `OpportunityDiscountCalculator` and `DiscountHelper` classes aren't applying the correct discounts on opportunities. Can you help me figure out what's wrong?_"

With both files added as context, Agentforce Vibes can act.

**Analyze and execute diagnostic actions**

- Run SOQL queries to check opportunity data and discount field values.
- Execute Apex code snippets to test the discount calculation logic.
- Query your org's metadata to verify field dependencies and validation rules.

**Identify and fix implementation issues**

- Automatically add `System.debug()` statements to track dataflow and execution paths.
- Modify the code to handle null values and add proper error checking.
- Update method signatures and fix incorrect logic in method calls between classes.

**Implement improvements directly**

- Refactor complex methods into smaller, more maintainable helper methods.
- Add comprehensive test methods with proper assertions and test data.
- Deploy the updated classes to your development org and run the tests.
- Generate debug logs and analyze the execution results to verify the fixes.

### Apex Development Context

When working with Apex classes, you can provide a comprehensive context:

```
I'm having issues with this Apex trigger:
[File context: /force-app/main/default/triggers/AccountTrigger.trigger]

Here's the handler class:
[File context: /force-app/main/default/classes/AccountTriggerHandler.cls]

The test is failing with these errors:
[Problem context: Shows IDE errors for test class]

Here's the test execution output:
[Terminal context: sf apex test run command output]
```

### Lightning Web Component Context

For LWC development, Agentforce Vibes can take comprehensive action:

```
My Lightning Web Component isn't working correctly:
[File context: /force-app/main/default/lwc/productCard/productCard.js]
[File context: /force-app/main/default/lwc/productCard/productCard.html]

The browser console shows these errors:
[Problem context: JavaScript errors from browser]

Here's what the Salesforce CLI deployment shows:
[Terminal context: sf project deploy start output]
```

**Agentforce Vibes can immediately:**

- Fix JavaScript syntax errors and update the component files.
- Generate and run Jest tests to validate component functionality.
- Deploy the corrected component to your org using Salesforce CLI.
- Create proper error handling and loading states in the component.
- Update the component's metadata configuration for proper Lightning page compatibility.

### Integration and API Context

When troubleshooting integrations, Agentforce Vibes can execute fixes:

```
My REST API integration is failing:
[File context: /force-app/main/default/classes/ExternalApiService.cls]

Here are the current debug logs:
[Terminal context: sf apex log tail output]

This worked before this commit:
[Git context: Recent commit that changed integration code]

The external API documentation:
[URL context: Link to external API docs]
```

**Agentforce Vibes can directly:**

- Execute test API calls to verify endpoint connectivity and authentication.
- Update the integration code to handle new API response formats.
- Create or update Named Credentials and Connected Apps as needed.
- Generate comprehensive test classes with mock HTTP responses.
- Deploy the updated integration and run end-to-end tests to verify functionality.

## Best Practices for Context Usage

Here are some best practices for using Salesforce context.

### Effective Context Usage

- Pin frequently referenced files or metadata for easy access.
- Use specific code blocks for targeted questions.
- Include relevant metadata for context-aware responses.
- Clear selected context when switching between different tasks.
- Combine multiple context types for comprehensive understanding.
- Reference specific files rather than describing code snippets.
- Include error context from both IDE and terminal output.
- Share recent changes when troubleshooting new issues.

### Common Salesforce Context Patterns

- **Deployment Issues**: Combine file context, terminal output, and problem context.
- **Test Failures**: Include test class, main class, and test execution output.
- **Component Development**: Reference component files, metadata, and any related Apex classes.
- **Integration Debugging**: Include service classes, debug logs, and external documentation.

## Limitations and Known Issues

When working with Agentforce Vibes context, be aware of these current limitations:

- Large files or extensive context may be truncated.
- Agentforce Vibes automatically manages context to stay within processing limits.
- Large files may not be fully included in context.
