---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d842944c71ba88d46e797d46bd32d9bad98319123f6ca3bf13f9774d5ba6614c
title: ConnectApi.FeedItemAttachment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-feed-item-attachment.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-item-attachment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 469817037bc7997e9f2a27ddcc7aa09d6da361d5df996d9f35d0bcfc27b2151b
products:
  - Salesforce Platform
---

# ConnectApi.FeedItemAttachment

Feed item attachment.

**important:** This class isn’t available in version 32.0 and later. In version 32.0 and later, [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feed-element-capability.md) is used.

This class is abstract.

Subclasses:

-   [ConnectApi.ApprovalAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-approval-attach.md)
-   [ConnectApi.BasicTemplateAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-basic-template.md)
-   [ConnectApi.CanvasTemplateAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-canvas-template.md)
-   [Connectapi.EmailMessage](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-emailmessage.md)
-   [ConnectApi.CaseComment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-case-comment.md)
-   [ConnectApi.ContentAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-content-attachment.md)
-   [ConnectApi.DashboardComponentAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-dashboard.md)
-   [ConnectApi.FeedPoll](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-feedpoll.md)
-   [ConnectApi.LinkAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-link-attachment.md)
-   [ConnectApi.RecordSnapshotAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-record-snapshot-attachment.md)
-   [ConnectApi.TrackedChangeAttachment](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-trackedchangeattachment.md)

Message segments in a feed item are typed as `ConnectApi.MessageSegment`. Feed item capabilities are typed as `ConnectApi.FeedItemCapability`. Record fields are typed as `ConnectApi.AbstractRecordField`. These classes are all abstract and have several concrete subclasses. At runtime you can use `instanceof` to check the concrete types of these objects and then safely proceed with the corresponding downcast. When you downcast, you must have a default case that handles unknown subclasses.

**important:** The composition of a feed can change between releases. Write your code to handle instances of unknown subclasses.

