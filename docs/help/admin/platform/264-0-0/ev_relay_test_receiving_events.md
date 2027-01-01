---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f25219506b615cad3ae2b89ce00df681d71b703088d4421bda51c8eb0bd12f68
title: Verify Receiving Events in CloudWatch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ev_relay_test_receiving_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ev_relay_test_receiving_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb0a69829237a61f63df2cd0d674678ba3ed539215a6e95c714cddd6fed96b8d
description: Verify that events sent from Salesforce are received in EventBridge using a CloudWatch log.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Verify Receiving Events in CloudWatch

Verify that events sent from Salesforce are received in EventBridge using a CloudWatch log.

1. Click the rule that you just created.
2. Under Targets, click the log. The CloudWatch log opens in a new tab.
3. Publish an event from Salesforce. In this example, we publish an event message with REST API.
    1. Perform a POST request to this URI. If using Postman, click **REST > SObject > SObject Create**, and replace the `:SOBJECT_API_NAME` placeholder with `Carbon_Comparison__e`.
        
        ```html
        /services/data/v58.0/sobjects/Carbon_Comparison__e/
        ```
        
        Use this request body.
        
        ```html
        {
          "Annual_Mileage__c" : "12003",
          "Current_Vehicle__c" : "Fast Car",
          "Model_Year__c" : "2021"
        }
        ```
        
        To find out about methods for publishing an event, see [Publishing Platform Events](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_publish.htm) in the Platform Events Developer Guide. For example, you can use REST API to publish this `Carbon_Comparison__e` event message.
4. You get a response similar to this response. The status of `OPERATION_ENQUEUED` means that the platform event message is published asynchronously.
    
    ```
    {
      "id": "e00xx0000000001AAA",
      "success": true,
      "errors": [
          {
              "statusCode": "OPERATION_ENQUEUED",
              "message": "e4aa03c9-d0e0-4c80-bf93-2e6779096018",
              "fields": []
          }
      ]
    }
    ```
5. Refresh the CloudWatch log stream. The received event is displayed in the log group, similar to this event.
    
    ```
    {
        "version": "0",
        "id": "6f33d717-8e35-4488-5690-89e681b5737c",
        "detail-type": "Carbon_Comparison__e",
        "source": "aws.partner/salesforce.com/00DRM000000LqxV2AS/0YLRM00000001es4AA",
        "account": "XXXXXXXXXXXX",
        "time": "2023-04-03T19:23:23Z",
        "region": "us-west-2",
        "resources": [],
        "detail": {
            "payload": {
                "CreatedById": "005RM000002eap4YAA",
                "Current_Vehicle__c": "Fast Car",
                "CreatedDate": "2023-04-03T19:23:22.686Z",
                "Model_Year__c": "2021",
                "Annual_Mileage__c": 12003
            },
            "schemaId": "mVBhpA7tU9MCtBEbqjycBQ",
            "id": "118dab75-7b45-498e-8478-52d0324c1060"
        }
    }
    ```
    
    The received event contains the payload of the Salesforce event in the `detail` field. The top-level fields, such as `version` and `detail-type`, are EventBridge event fields. The `detail-type` field contains the Salesforce event API name. In combination with the `source` field, the `detail-type` field identifies the fields and values that appear in the `detail` field. For more information, see [Amazon EventBridge events](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-events.html) in the AWS documentation.