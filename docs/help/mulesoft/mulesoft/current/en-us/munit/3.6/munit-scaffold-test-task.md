---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4281ac8853745f525c633b347c649e8d042622714c612d58ec1c11821e24586a
title: Scaffold a Template for an MUnit Test from an API Specification
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/munit/3.6/munit-scaffold-test-task.md
canonical_url: https://docs.mulesoft.com/munit/3.6/munit-scaffold-test-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3dafd4bd29f13d614be2c6460429fa0b9ebc44d71805366ac43e8176fe13d03c
description: MuleSoft Documentation Site
products:
  - MUnit
release: "3.6"
latest: false
---
---
product: MUnit
version: 3.6
---

# Scaffold a Template for an MUnit Test from an API Specification

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can use APIkit to automatically generate an empty structure for an MUnit test suite based on
your API specification.

Because your Mule project is generated using APIkit, you can use APIkit to automatically scaffold an
empty MUnit test suite, based on the endpoints described in your API specification. Scaffolding does
not generate the test itself, but generates a tool to help you start writing the test.

To create this empty test suite:

1.  Locate and right-click the APIkit router in your project.

2.  Select **Create Test Suite for Project From API Specification**.
