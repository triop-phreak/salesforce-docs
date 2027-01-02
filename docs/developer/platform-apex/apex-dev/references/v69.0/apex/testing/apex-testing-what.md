---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac6c557ac600fe8d128c70edc80e1d24fa54e90cd0c1c88e48f2235d579b49fb
title: What to Test in Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/testing/apex-testing-what.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-what.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbdb14bb107bd459bee8cc89da79abde2c91a58d9bb19e666b83bb79fd7bb6b0
products:
  - Salesforce Platform
---

# What to Test in Apex

Salesforce recommends that you write tests for the following:

- **Single action**: Test to verify that a single record produces the correct, expected result.
- **Bulk actions**: Any Apex code, whether a trigger, a class or an extension, may be invoked for 1 to 200 records. You must test not only the single record case, but the bulk cases as well.
- **Positive behavior**: Test to verify that the expected behavior occurs through every expected permutation, that is, that the user filled out everything correctly and did not go past the limits.
- **Negative behavior**: There are likely limits to your applications, such as not being able to add a future date, not being able to specify a negative amount, and so on. You must test for the negative case and verify that the error messages are correctly produced as well as for the positive, within the limits cases.
- **Restricted user**: Test whether a user with restricted access to the sObjects used in your code sees the expected behavior. That is, whether they can run the code or receive error messages.

**note:** Conditional and ternary operators are not considered executed unless both the positive and negative branches are executed.

For examples of these types of tests, see [Testing Example](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-example.md).
