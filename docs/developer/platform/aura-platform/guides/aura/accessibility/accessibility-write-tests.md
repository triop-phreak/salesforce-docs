---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 566e6f2f64de7bf863d7991d15f5aa8aac393aa8527bdb412d665212e6fceb5b
title: Write Aura Component Accessibility Tests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/accessibility/accessibility-write-tests.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/accessibility-write-tests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 389053784a48ecdcf1aec1ae48ffd4ab5cb6d8fced85abffe24d86114abd1aad
products:
  - Salesforce Platform
---

# Write Aura Component Accessibility Tests

When you develop with Aura components, you can use Salesforce’s test tools to check for common accessibility issues.

You can call Aura accessibility tests in two environments.

-   For JavaScript tests, use `$A.test.assertAccessible()`.
-   For WebDriver tests, use `auraTestingUtil.assertAccessible()`.

These functions check the rendered DOM elements to make sure they pass Salesforce’s accessibility validation.

When you use these tools, there are two outcomes: pass or fail. If the tool doesn’t find any accessibility exceptions, it returns an empty string. If the tool does find accessibility exceptions, it returns the accessibility rule that failed, the erroneous tag, and a stack trace of where it was found in the code.

Since Aura components and pages are dynamic, make sure to retest your components’ accessibility every time something changes in the DOM. Otherwise you aren’t checking every UI state your users encounter.

The Aura accessibility tests look for these issues:

-   Images without `alt` attributes
-   Anchor elements without textual content
-   `input` elements without associated labels
-   Radio button groups not in `fieldset` tags
-   `iframe` or `frame` elements with empty `title` attributes
-   `fieldset` elements without `legend` tags
-   `th` element without a `scope` attribute
-   `head` element with an empty `title` attribute
-   Headings (`H1`, `H2`, and so forth) increasing by more than one level at a time
-   CSS color contrast ratio between text and background less than 4.5:1

These tests aren’t all-encompassing. If your code passes every test, it’s not a guarantee that your product is fully accessible. However, these tests do surface major accessibility issues, and ensure that your code remains accessible.

-   **[Accessibility Tests Example](https://developer.salesforce.com/docs/platform/aura-platform/guide/accessibility-tests-example.md)**  


    If you’ve made a component accessible, write tests to make sure it stays that way. You can write automated tests for a variety of accessibility concerns, including expected keyboard functionality and that the role, state, and property ARIA values for HTML elements are correct.

-   **[Other Accessibility Automation Tools](https://developer.salesforce.com/docs/platform/aura-platform/guide/accessibility-tools.md)**  


    There are a number of robust open-source tools and mobile test frameworks for testing for accessibility.


