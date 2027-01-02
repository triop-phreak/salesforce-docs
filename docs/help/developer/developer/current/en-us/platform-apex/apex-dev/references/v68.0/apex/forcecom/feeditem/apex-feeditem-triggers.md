---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cada915f87449b57b505432ff0929cbb373c7623b4e5e8cd9b8cff86bb6d5d0a
title: Moderate Feed Items with Triggers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/feeditem/apex-feeditem-triggers.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-feeditem-triggers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ebe685904816da804ca35893c8ac4772e68cfa1e307cdb801e95f29f59e4170
products:
  - Salesforce Platform
---

# Moderate Feed Items with Triggers

Write a trigger for FeedItem to automate the moderation of posts in an org or Experience Cloud site. Use triggers to ensure that posts conform to your company’s communication policies and don’t contain unwanted words or phrases.

| Required Editions                                                                        |
| ---------------------------------------------------------------------------------------- |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

|                                                             |             |
| ----------------------------------------------------------- | ----------- |
| User permissions needed to save Apex triggers for FeedItem: | Author Apex |

Write an Apex _before insert_ trigger to review the feed item body and change the status of the feed item if it contains a blocklisted phrase. To create a trigger for feed items from Setup, enter `FeedItem Triggers` in the `Quick Find` box, then select **FeedItem Triggers**. Alternatively, you can create a trigger from the Developer Console by clicking **File** | **New** | **Apex Trigger** and selecting FeedItem from the **sObject** drop-down list.

This example shows a _before insert_ trigger on FeedItem that is used to review each new post. If the post contains the unwanted phrase, the trigger also sets the status of the post to `PendingReview`.



```apex
trigger ReviewFeedItem on FeedItem (before insert) {
    for (Integer i = 0; i<trigger.new.size(); i++) {

        // We don't want to leak "test phrase" information.

        if (trigger.new[i].body.containsIgnoreCase('test phrase')) {
            trigger.new[i].status = 'PendingReview';
            System.debug('caught one for pendingReview');
        }
    }
}
```
