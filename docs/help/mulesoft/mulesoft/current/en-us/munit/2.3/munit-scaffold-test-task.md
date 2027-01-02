---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9b99ce48a98212d75e9610ab104752572b976016597c21b55bd1c9f3a4fef890
title: Scaffold a Template for an MUnit Test from an API Specification
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/munit/2.3/munit-scaffold-test-task.md
canonical_url: https://docs.mulesoft.com/munit/2.3/munit-scaffold-test-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d973f2271a1823c94df97a5b05f18efb92b6a5bcdc6e1955dfb685cdf8770246
description: MuleSoft Documentation Site
products:
  - MUnit
release: "2.3"
latest: false
---
---
product: MUnit
version: 2.3
---

# Scaffold a Template for an MUnit Test from an API Specification

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can use APIKit to automatically generate an empty structure for an MUnit test suite based on
your API specification.

Because your Mule project is generated using APIKit, you can use APIKit to automatically scaffold an
empty MUnit test suite, based on the endpoints described in your API specification. Scaffolding does
not generate the test itself, but generates a tool to help you start writing the test.

To create this empty test suite:

1.  Locate and right-click the APIKit router in your project.

2.  Select **Create Test Suite for Project From API Specification**.
