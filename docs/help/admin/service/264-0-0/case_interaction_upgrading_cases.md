---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f595d762853d85b0733bfaa38daba8dc8e32f406709ce919411371b36fa8841f
title: Case Feed Upgrade Results in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/case_interaction_upgrading_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.case_interaction_upgrading_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74ee82d900dda56c0bd4dfd74830720ca9cb2823e7a5f692d1d58aca7907b524
description: When you enable Case Feed for your organization, an upgrade process converts active cases to the new interface and creates feed items for activity on those cases.
products:
  - Service Cloud
release: "264"
---
# Case Feed Upgrade Results in Salesforce Classic

When you enable Case Feed for your organization, an upgrade process converts active cases to the new interface and creates feed items for activity on those cases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

During the upgrade process, users don't notice anything different. After the process is complete, users for whom you've enabled Case Feed see existing and new cases in the new interface, while users without Case Feed continue to see traditional cases.

Here’s what happens when cases are upgraded to the new interface:

- The 5000 most recent, active cases in your organization are converted to the Case Feed interface. The case conversion process varies depending on the number of cases being converted and the complexity of the data they contain. For example, cases with multiple email messages or other attachments can take longer to convert than other cases.
- Older cases are also upgraded if they have comments, emails, or logged calls that were added to the case within the date range that applies to the original 5000 converted cases. You can have up to 500 cases with current comments, up to 500 with current emails, and up to 500 with current logged calls for a total of 1500 additional converted cases.
- The following items are added to the feed for each case:
    - Up to 60 email messages.
    - Up to 60 private and public comments. These comments are converted to Chatter posts during the upgrade.
    - Up to 60 logged calls. Some logged calls that were created before you upgraded to Case Feed can appear in the feed as tasks.
- The Case Feed interface is enabled for all new cases, giving users access to the publisher and feed.
- The Case Detail view becomes available, and contains additional information about the case, including items that remain in their current related lists.

You receive an email message when the upgrade process has finished.

## Best Practices

- For the smoothest upgrade experience, we recommend enabling Case Feed in a full-copy sandbox organization before you enable it in your production organization. Enabling Case Feed in a full-copy sandbox org helps you determine how long the case conversion process takes and lets you review some sample cases in the new user interface.
- After you enable Case Feed in your production organization, wait until the upgrade process has finished to give users access. We recommend first assigning Case Feed to a single user, who can review some of the converted cases to be sure the upgrade process was successful, and then making it available to other users.

#### See Also

- [Set Up Cases for Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.case_interaction_setting_up.htm&release=264.0.0&type=5 "Follow these high-level steps to set up Case Feed in Salesforce Classic.")
- [Enable Case Feed Actions and Feed Items in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.case_interaction_enabling.htm&release=264.0.0&type=5 "Enabling Case Feed actions and feed items gives your users access to some standard actions they need when working with cases, such as Email and Change Status, and to feed items related to those actions.")