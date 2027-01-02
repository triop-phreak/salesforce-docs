---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 387b6d147579e46238113bd9dcec141269b68a6e21a9278012511337ecbdffcc
title: Test Lightning Web Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/testing/testing.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/testing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4345acfa75efdb20d869ea1a30d5da5399a2627a291a721faf1b36a48a9d62ac
products:
  - Salesforce Platform
---
# Test Lightning Web Components

Jest is a powerful tool with rich features for writing JavaScript tests. Use Jest to write unit tests for all of your Lightning web components.

Run Jest tests at the command line or (with some configuration) within your IDE. Jest tests don’t run in a browser or connect to an org, so they run fast. When run in “watch mode” they give you immediate feedback while you’re coding. Jest tests work only with Lightning web components, they don’t work with Aura components.

Write Jest tests to:

- Test a component in isolation
- Test a component’s public API (`@api` properties and methods, events)
- Test basic user interaction (clicks)
- Verify the DOM output of a component
- Verify that events fire when expected

**tip:** The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo is filled with Jest tests. Look for Jest tests in the `__tests__` folders within the Lightning web components in `force-app/main/default/lwc`.

**See Also**

- [Jest: Delightful JavaScript Testing](https://jestjs.io/)
- [Lightning Aura Components Developer Guide: Testing Components with Lightning Testing Service](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/lightning_testing_intro.htm)
