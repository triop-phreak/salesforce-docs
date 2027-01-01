---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 83fe44e301b0f3a2585cf4760fc7b6efad59caa4eb1a9e2133c06c05fd48caaa
title: What to Test in Apex
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/apex_testing_what.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_what.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0610a2bb91699546524abe5e65de6a5f040bc94cb96c6000da49c4af21c7ef79
---
# What to Test in Apex

Salesforce recommends that you write tests for the following:

- **Single action**: Test to verify that a single record produces the correct, expected result.
- **Bulk actions**: Any Apex code, whether a trigger, a class or an extension, may be invoked for 1 to 200 records. You must test not only the single record case, but the bulk cases as well.
- **Positive behavior**: Test to verify that the expected behavior occurs through every expected permutation, that is, that the user filled out everything correctly and did not go past the limits.
- **Negative behavior**: There are likely limits to your applications, such as not being able to add a future date, not being able to specify a negative amount, and so on. You must test for the negative case and verify that the error messages are correctly produced as well as for the positive, within the limits cases.
- **Restricted user**: Test whether a user with restricted access to the sObjects used in your code sees the expected behavior. That is, whether they can run the code or receive error messages.

![Note](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/images/icon_note.png)

#### Note

Conditional and ternary operators are not considered executed unless both the positive and negative branches are executed.

For examples of these types of tests, see [Testing Example](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_example.htm).