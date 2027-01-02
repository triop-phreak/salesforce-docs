---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03389f84c8d26f0752f76f6e9d161f720666275bbe2e51e1e0170da28563d46b
title: Customize Synced Contact Record Fields Using CTRDataSyncFunction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-example-ctrdatasync.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-example-ctrdatasync.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b3310216497bbfd8e362cf7dba78c3cdb84c82f529a38fc8bad81d95589b828
products:
  - Service Cloud Voice
---

# Customize Synced Contact Record Fields Using CTRDataSyncFunction

Although the provided CTRDataSyncFunction Lambda automatically syncs many of the fields between Amazon’s contact record (previously called contact trace record or CTR) and a VoiceCall record, you can customize this function to sync additional fields.

The [CTRDataSyncFunction Lambda documentation](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-ctrdatasyncfunction.md) lists all the fields that are automatically synced with a VoiceCall record. Use these instructions to sync more fields.

1.  In your Salesforce org, create a custom field on the [VoiceCall](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecall.htm) object for the desired attribute in the [CTR data model](https://docs.aws.amazon.com/connect/latest/adminguide/ctr-data-model.html).

2.  In Amazon Connect, select the CTRDataSyncFunction Lambda function. From the menu select **Actions** | **Export function** so that you can get access to the function source code. If you already have the source code for this function, you don’t need to perform this step.

    ![Export Lambda function](https://developer.salesforce.com/media/voice-dev-guide/voice_examples_ctrdatasync_export_function.png)

3.  In the `utils.js` file for the CTRDataSyncFunction Lambda, update the end of the **transformCTR(ctr)** function (where there’s a comment to `Add custom fields here`).

    ```javascript
    // Check if there are custom contact attributes
    if (ctr.Attributes) {
        let callAttributes = {};
     
        // Get contact attributes data into call attributes
        callAttributes = getCallAttributes(ctr.Attributes);
    
        // Add custom fields here ← ADD YOUR CODE HERE!!!
    
        voiceCall.callAttributes = JSON.stringify(callAttributes);
    }
    ...
    ```

    In that location, you can add any custom attributes to the **callAttributes** object. Add this code before the **JSON.stringify(callAttributes)** line. Your custom attributes are synced along with the automatically-synced attributes. The following example adds two fields to the list of synced fields:

    ```javascript
    // Check if there are custom contact attributes
    if (ctr.Attributes) {
        let callAttributes = {};
     
        // Get contact attributes data into call attributes
        callAttributes = getCallAttributes(ctr.Attributes);
    
        // Add custom fields here
    
        // Custom field from ctr.Attributes 
        if (ctr.Attributes.ConnectionAttempts) {
            callAttributes.ConnectionAttempts__c = ctr.Attributes.ConnectionAttempts;
        }
        // Custom field in ctr (but not in ctr.Attributes)
        if (ctr.DisconnectReason) {
            callAttributes.DisconnectReason__c = ctr.DisconnectReason;
        }
     
        voiceCall.callAttributes = JSON.stringify(callAttributes);
    }
    ...
    ```

4.  Deploy the new version of the Lambda function in your Amazon Connect instance.

    To learn more about managing Lambda function versions, see [Lambda function versions](https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html) in the AWS Lambda Developer Guide.


In subsequent calls, the new data is synced.

**See Also**  


-   [AWS Lambda Developer Guide](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html)

