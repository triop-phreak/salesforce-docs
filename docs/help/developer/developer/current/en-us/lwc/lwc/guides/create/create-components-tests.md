---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4848727bb26e16ab43e57693007d79975a2b8d7839221689c858fdf393330718
title: Component Tests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-tests.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-tests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c05ea7d7cd7a94a417cc2f886890272d5324a97accd84b0305ead1963688fa55
products:
  - Salesforce Platform
---
# Component Tests

To create Jest tests for a component, create a folder called `__tests__` at the top level of the component’s folder. Save the tests inside the `__tests__` folder.

```asciidoc
myComponent
    ├──myComponent.html
    ├──myComponent.js
    ├──myComponent.js-meta.xml
    ├──myComponent.css
    └──__tests__
        └──myComponent.test.js

```

Jest runs JavaScript files in the `__tests__` directory. Test files must have names that end in `.js`, and we recommend that tests end in `.test.js`. You can have a single test file with all of your component tests, or you can have multiple files to organize related tests. Test files can be placed in sub folders.

**See Also**

- [Write Jest Tests for Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/testing/unit-testing-using-jest-create-tests.md)
