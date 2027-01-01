---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 118feb631d1d268ec4401a0fb2561529ffa28332e6b6840ba687c6f3f62ec6f8
title: Enter an Email Address in Omniscripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscripts_email_element_16703.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_email_element_16703.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50542fb68db83c881a716ef1c4485b186e2397a7e155139f56b3fa4ca64ba510
description: Enable users to enter an email address by adding the Email element to your Omniscript. Update the default allowable format with Validation Options.
products:
  - Omnistudio
release: "264"
---
# Enter an Email Address in Omniscripts

Enable users to enter an email address by adding the Email element to your Omniscript. Update the default allowable format with Validation Options.

If needed, update data validation options:

- In **Pattern**, enter a pattern to override the default allowable email format. Use simple pattern matching. Regular expressions (regex) are accepted. See [Regular Expressions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions).
- In **Pattern Error Text**, enter the message displayed if the input doesn’t match the expression in **Pattern**.

For additional properties, see [Common Omniscript Element Properties](https://help.salesforce.com/s/articleView?id=xcloud.os_common_omniscript_element_properties_definitions__10687.htm&release=264.0.0&type=5 "Each Omniscript element has settings, some of which are unique to that element. Some settings are common among the elements, though some of these setting aren’t available in all elements. To edit these settings, use the Properties pane on the Designer.").