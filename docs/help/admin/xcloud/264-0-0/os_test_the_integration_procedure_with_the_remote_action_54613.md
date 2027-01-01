---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa9b5ac55dda34c9a60b780ce4900ed788c67439b0e680a52760374e1602a929
title: Test the Integration Procedure with the Remote Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_test_the_integration_procedure_with_the_remote_action_54613.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_test_the_integration_procedure_with_the_remote_action_54613.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 342beccaa632ab2ce451bf61ae6f6d30d9ab73210e5911ac77c54d0165371f58
description: After you have created the example Integration Procedure with the Remote Action, the final task is to test it.
products:
  - Omnistudio
release: "264"
---
# Test the Integration Procedure with the Remote Action

After you have created the example Integration Procedure with the Remote Action, the final task is to test it.

1. Go to the Preview tab and click **Execute**. The output should look like this:
    
    ```
    {
      "response": {},
      "vlcchainableStepDepth": 0,
      "ResponseAction1Status": true,
      "MyName": {
        "Full Name": "Dave Smith"
      },
      "MyNameStatus": true,
      "ReserializeApexFunctionStatus": true,
      "ReserializeApex": {
        "result": {
          "name": "Dave Smith"
        },
        "errorCode": "INVOKE-200",
        "error": "OK"
      },
      "ReserializeApexStatus": true,
      "options": {
        "queueableChainable": false,
        "ignoreCache": true,
        "resetCache": false,
        "chainable": false
      }
    }
    ```
    
    Note that this Integration Procedure successfully passes the value of the `name` variable in the Apex class to its `Full Name` node.
2. Go to the Properties tab, select the ReserializeApexFunction component, and click **Active** to remove the check. This turns off reserialization.
3. Go to the Preview tab and click **Execute** again. The output should look like this:
    
    ```
    {
      "response": {},
      "vlcchainableStepDepth": 0,
      "ResponseAction1Status": true,
      "MyName": {
        "Full Name": ""
      },
      "MyNameStatus": true,
      "ReserializeApex": {
        "result": {
          "name": "Dave Smith"
        },
        "errorCode": "INVOKE-200",
        "error": "OK"
      },
      "ReserializeApexStatus": true,
      "options": {
        "queueableChainable": false,
        "ignoreCache": true,
        "resetCache": false,
        "chainable": false
      }
    }
    ```
    
    Note that the `Full Name` node has no value.
4. Go to the Properties tab, select the ReserializeApex component, and change the **Remote Options Value** to `true`. This enables reserialization in a different way.
5. Go to the Preview tab and click **Execute** a third time. The output should look like this:
    
    ```
    {
      "response": {},
      "vlcchainableStepDepth": 0,
      "ResponseAction1Status": true,
      "MyName": {
        "Full Name": "Dave Smith"
      },
      "MyNameStatus": true,
      "ReserializeApex": {
        "error": "OK",
        "errorCode": "INVOKE-200",
        "result": {
          "name": "Dave Smith"
        }
      },
      "ReserializeApexStatus": true,
      "options": {
        "queueableChainable": false,
        "ignoreCache": true,
        "resetCache": false,
        "chainable": false
      }
    }
    ```
    
    Note that the `Full Name` node has a value again.