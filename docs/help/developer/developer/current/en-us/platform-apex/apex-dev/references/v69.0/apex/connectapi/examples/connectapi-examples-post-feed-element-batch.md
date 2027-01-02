---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f06a30af595f6b6b772b9edc82c884ac709d44d73ae5d0799879768d4450f098
title: Post a Batch of Feed Elements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/examples/connectapi-examples-post-feed-element-batch.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-feed-element-batch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19103486d1c170a411c26aa1cbdd542610dfaf27fd8ead33b137f8ea29249889
products:
  - Salesforce Platform
---

# Post a Batch of Feed Elements

Use a trigger to call a method to bulk post to the feeds of accounts.

This trigger calls [`postFeedElementBatch(communityId, feedElements)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterFeeds_static_methods.htm#apex_ConnectAPI_ChatterFeeds_postFeedElementBatch_1) to bulk post to the feeds of newly inserted accounts.



```apex
trigger postFeedItemToAccount on Account (after insert) {
    Account[] accounts = Trigger.new;

    // Bulk post to the account feeds.

    List<ConnectApi.BatchInput> batchInputs = new List<ConnectApi.BatchInput>();

    for (Account a : accounts) {
        ConnectApi.FeedItemInput input = new ConnectApi.FeedItemInput();

        input.subjectId = a.id;

        ConnectApi.MessageBodyInput body = new ConnectApi.MessageBodyInput();
        body.messageSegments = new List<ConnectApi.MessageSegmentInput>();

        ConnectApi.TextSegmentInput textSegment = new ConnectApi.TextSegmentInput();
        textSegment.text = 'Let\'s win the ' + a.name + ' account.';

        body.messageSegments.add(textSegment);
        input.body = body;

        ConnectApi.BatchInput batchInput = new ConnectApi.BatchInput(input);
        batchInputs.add(batchInput);
    }

    ConnectApi.ChatterFeeds.postFeedElementBatch(Network.getNetworkId(), batchInputs);
}
```
