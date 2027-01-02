---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed6f01b12dca43653101aebf917de35a872655f2469b8ee9390a175bb75845d4
title: Understand Slack App Testing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforce-slack-sdk/apex-slack-sdk/guides/test/test_intro.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/guide/test_intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32c231071c2721b3ec829b87393e586f969ed74308403f65499cab6f691fd8a9
products:
  - Slack
---
# Understand Slack App Testing

Testing is a critical part of the development process. As with Apex development, we recommend that you use a _test-driven_ development process, which is testing at the same time as code development. When working with Apex SDK for Slack, use the test harness framework to test your Slack apps.

Before you can [package and distribute](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/packaging/packaging.md) a Slack app, your unit tests must cover at least 75% of your Apex code, and all of those tests must complete successfully. See [Understanding Testing in Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_intro.htm).

## What to test in a Slack App

The test harness is the entry point for testing Slack apps. It mocks the Apex SDK for Slack elements for running in a test environment, allowing the creation of a Slack state as needed.

We recommend that you test your actions, event handlers, slash commands, shortcuts, asserting against a real representation of your views and data.

These are useful concepts to understand for writing your tests.

**Test Harness**

The Test Harness mocks out necessary elements to run in a test environment. It allows the creation of a fresh Slack state at will.

**Slack State**

A mocked instance of the Slack infrastructure. Contains a default enterprise, team (workspace), channel, and user.

**Slack User Session**

A mock of a typical Slack Client allowing for interaction within the test harness. Contains state information for the user experience and allows simulating user interactions.

**Test Components**

The test components in the [`Slack.TestHarness` class](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/apex_ref/apex_ref_testharness.md) are a one to one mapping of [components](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/components/reference.md) to Apex objects that can invoke actions and be asserted against during a test execution. Components are created from the generated view definition.

## Considerations and Limitations

Testing is not yet supported for these features.

- Threaded conversations
- Private conversations
- User management within channels
- Channel-specific features like pinned messages
- User-specific features like saved messages
- Use of a client directly to emulate a call out to Slack
