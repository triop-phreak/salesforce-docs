---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8488fe39bddcd757eab3a2be82f07d355c39dfe71168354130c4ae26f3c88f41
title: "Step 2: Create a PushTopic (Legacy)"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/code-examples/code-sample-java-create-pushtopic.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-java-create-pushtopic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 999521f6b276d305d882cac6e9cee995479e95e0790befdea6795ee651814c5e
products:
  - Salesforce Platform
---

# Step 2: Create a PushTopic (Legacy)

Create a PushTopic in the Developer Console. Event notifications are generated for updates that match the query.

**important:** PushTopic events is a legacy product. Salesforce no longer enhances PushTopic events with new features and provides limited support for this product. Instead of PushTopic events, consider using Change Data Capture events. To subscribe to change events, see [Java Quick Start for Pub/Sub API](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/qs-java-quick-start.html) in the *Pub/Sub API Guide*. To learn about Change Data Capture, see the [*Change Data Capture Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm) and the [Change Data Capture Basics](https://trailhead.salesforce.com/content/learn/modules/change-data-capture) Trailhead module.

1.  Open the Developer Console.

2.  Click **Debug** | **Open Execute Anonymous Window**.

3.  In the Enter Apex Code window, paste in the following Apex code, and click **Execute**.

    ```apex
    PushTopic pushTopic = new PushTopic();
    pushTopic.Name = 'InvoiceStatementUpdates';
    pushTopic.Query = 'SELECT Id, Name, Status__c, Description__c FROM Invoice_Statement__c';
    pushTopic.ApiVersion = 68.0;
    pushTopic.NotifyForOperationCreate = true;
    pushTopic.NotifyForOperationUpdate = true;
    pushTopic.NotifyForOperationUndelete = true;
    pushTopic.NotifyForOperationDelete = true;
    pushTopic.NotifyForFields = 'Referenced';
    insert pushTopic;
    ```

    **note:** If your organization has a namespace prefix defined, then you’ll need to preface the custom object and field names with that namespace when you define the PushTopic query. For example, `SELECT Id, Name, namespace__Status__c, namespace__Description__c FROM namespace__Invoice_Statement__c`.

    Because `NotifyForOperationCreate`, `NotifyForOperationUpdate`, `NotifyForOperationDelete` and `NotifyForOperationUndelete` are set to `true`, Streaming API evaluates records that are created, updated, deleted, or undeleted and generates a notification if the record matches the PushTopic query. Because `NotifyForFields` is set to `Referenced`, Streaming API will use fields in both the SELECT clause and the WHERE clause to generate a notification. Whenever the fields `Name`, `Status__c`, or `Description__c` are updated, a notification will be generated on this channel. For more information about `NotifyForOperationCreate`, `NotifyForOperationUpdate`, `NotifyForOperationDelete`, `NotifyForOperationUndelete`, and `NotifyForFields`, see [Event Notification Rules](https://developer.salesforce.com/docs/platform/api-streaming/using/events-and-notifications/event-notification-rules-intro.md).

    **note:** In API version 28.0 and earlier, notifications are only generated when records are created or updated. The `NotifyForOperationCreate`, `NotifyForOperationUpdate`, `NotifyForOperationDelete`, and `NotifyForOperationUndelete` fields are unavailable and the `NotifyForOperations` enum field is used instead to set which record events generate a notification. For more information see [PushTopic](https://developer.salesforce.com/docs/platform/api-streaming/reference/objects/pushtopic.md).


