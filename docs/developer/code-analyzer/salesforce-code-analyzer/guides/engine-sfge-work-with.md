---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76434c1789fb8754bebcf86cc866f9e7bd9e425a137bd81f19f087a91d184809
title: Work with Salesforce Graph Engine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/code-analyzer/salesforce-code-analyzer/guides/engine-sfge-work-with.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/engine-sfge-work-with.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5787a77196ede3bf5a73b8575ff9004c9c6e62ef88e57d19e491f3a24eace2ca
products:
  - Salesforce Platform
---
# Work with Salesforce Graph Engine

Before you learn about Salesforce Graph Engine, review how code paths are structured with data flow analysis. Each code path typically consists of these elements.

- **Entry Point**: The starting code location of the path of execution from an external interaction.
- **Source**: The code location where data can originate from. When data is passed into an entry point, then the entry point is the source for that data. Data can also be produced or read other than getting passed into the entry point, making it possible for the data source to also be in the middle of a code path.
- **Sink**: The ending code location where data can be consumed or modified.
- **Sanitizer**: The check that happens between the source and sink to ensure that an appropriate action happens or an inappropriate action doesn't happen.

One of the primary checks that Salesforce Graph Engine performs is that each code path containing a source and a sink of data also contains a sanitizer in between the source and the sink. When the sanitizer is missing, Graph Engine returns a violation. To avoid violations, ensure that each path created from any source to sink is sanitized.

A source can lead to multiple sinks. Also, a sink can be reached through multiple sources. There can be multiple paths between the same source and sink.

## Interpret Your Results

The Salesforce Graph Engine uses the same results output schema that other engines use; see [Interpret the Run Results](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/analyze.md#interpret-the-run-results) for information about human-readable output, and the [Output Schema Reference](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/output-schemas.md) for details about machine-readable outputs, such as JSON and XML.

Graph Engine results always have at least two locations: the first location is the entry point and the last location is the sink. Here's sample output that shows the entry point and sink associated with an ApexFlsViolation violation.

```json
  "violations": [
    {
      "rule": "ApexFlsViolation",
      "engine": "sfge",
      "severity": 2,
      "tags": [
        "DevPreview",
        "Security",
        "Apex"
      ],
      "primaryLocationIndex": 1,
      "locations": [
        {
          "file": "force-app/main/default/classes/SampleDataController.cls",
          "startLine": 3,
          "startColumn": 24
        },
        {
          "file": "force-app/main/default/classes/SampleDataController.cls",
          "startLine": 22,
          "startColumn": 9
        }
      ],
      "message": "CRUD validation is missing for [DELETE] operation on [Property__c].",
      "resources": []
    }
  ]
```

The Flow Scanner engine's results provide slightly different code paths from the Salesforce Graph Engine results. The Flow Scanner engine's code paths start from the data source whereas the Salesforce Graph Engine's code paths always start from the entry point, which aren't always the same as the data source.

## Suppress Violations
Like all security tools, Graph Engine can create false negatives or false positives. For example, the engine can fail to create a violation where the code is insecure, which is a false negative. Or it can create a violation even though the code is secure, a false positive.
If you determine that Graph Engine created a false positive, add suppression markers to your code so that Graph Engine doesn’t display that violation anymore.
 
 ```
 //Code-analyzer-suppress(sfge:ApexFlsViolation)
export function formatPrice(price, currency = 'USD') 
{
   return new Intl.NumberFormat('en-US', {
       style: 'currency',
       currency: currency
   }).format(price);
}
 ```
 
See [Suppress Violations](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/suppress-violations.md), for more information. 

## Unblock Graph Engine Analysis

If your Graph Engine analysis is intentionally blocked, it’s because Graph Engine identified something incorrect in your code. You must modify your code to unblock the analysis. Depending on the situation, you see one of these messages.

| Message                                                             | Violation             | When it Occurs                                                                                      |
| ------------------------------------------------------------------- | --------------------- | --------------------------------------------------------------------------------------------------- |
| Remove unreachable code to proceed with the analysis.               | User Action           | <ul><li>Returned one time on an entire analysis.</li><li>Analysis of all code is blocked.</li></ul> |
| Rename or delete this reused variable to proceed with the analysis. | User Action Violation | <ul><li>Returned on a single path.</li><li>Analysis of only that code path is blocked.</li></ul>    |

### Examples:

### User Action Example

This code example produces multiple actions, such as a `throw` statement followed by a `return` statement.

```
public Integer foo(String input) {
	If (input == ‘Account’) {
		throw new Exception();
		return 5;
	}
	return 10;
}
```

A Graph Engine analysis attempt on this code results in the entire analysis being blocked and the User Action message is returned: `Remove unreachable code to proceed with the analysis`.

### User Action Violation Example

This code example reuses a variable, `String input`, in the same scope of a method.

```
public Integer foo(String input) {
	String input = ‘another value’;
	System.debug(input);
}
```

A Graph Engine analysis attempt on this code path results in a User Action Violation on this path. Analysis on other paths can proceed. Sometimes other violations are returned. This message is returned: `Rename or delete this reused variable to proceed with the analysis`.

## Limitations of Salesforce Graph Engine

Graph Engine has these limitations.

- Error logs shown as `Internal error. Work in progress. Please ignore` indicate that the entry point’s analysis didn’t complete successfully. We’re working on fixing this issue. In the meantime, you must verify the validity of this error manually.
- Graph Engine handles unique class names. If the source code has two distinctly different files that have classes with duplicate names, Graph Engine fails with an error message: `<example_class> is defined in multiple files`. In cases like these, provide a `--workspace` subpath to the source directory that has only one of the file names, set `--target` to the second file name, then rerun the `code-analyzer run` command.
- Graph Engine doesn’t handle anonymous Apex script. Provide the class directory path as the `--workspace` that doesn’t include any anonymous Apex script.
- Graph Engine doesn’t handle namespace placeholders. Leave the namespace placeholder blank.
- Graph Engine supports Apex property chains with a depth of 2 or fewer. For example, Graph Engine supports `Object.x` but not `Object.x.y`.
- Graph Engine doesn’t scan Apex triggers.
