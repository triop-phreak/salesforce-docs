---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5422f130acbee06a5d0a48b6f36a486ea442659022cd97576adbef953eb55ae1
title: How to Use Salesforce Lambda Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lambda-functions.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-functions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bb4100da7ae66c1bc356ae943efc602bc3999e53b208be39e5ab085fe8e0057
products:
  - Service Cloud Voice
---

# How to Use Salesforce Lambda Functions

Salesforce provides several Lambda functions for use in your Voice contact flows. These functions are used by the sample contact flows, and you can also use them in your own contact flows.

To learn more about Lambda functions, see [Amazon’s AWS Lambda Developer Guide](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html). When fine-tuning your contact flows, you often access contact attributes using Amazon’s JSONPath syntax. Be sure to review [Amazon documentation on how to reference these attributes](https://docs.aws.amazon.com/connect/latest/adminguide/connect-attrib-list.html).

Salesforce occasionally updates the Lambda functions. To learn how to update these functions, see [Update Your Contact Center](https://help.salesforce.com/articleView?id=service.voice_update_cc.htm&type=5) in Salesforce Help.

For functions with multiple actions (`InvokeTelephonyIntegrationAPI` and `InvokeSalesforceRestApiFunction`), you must specify the action name in an input parameter named **methodName**. Create an attribute for the **methodName** key, as documented with each function. Additional parameters may be necessary for each method.

![methodName attribute](https://developer.salesforce.com/media/voice-dev-guide/voice_invoke_lambda_function.png '{"class": "image-sm"}')

After calling a Lambda function, be sure to store the output value using a **Set contact attributes** block. If you don’t store the output, subsequent calls can overwrite this value.

![Set contact attributes](https://developer.salesforce.com/media/voice-dev-guide/voice_set_contact_attributes.png '{"class": "image-sm"}')

In the **Set contact attributes** block, the **Attribute** must match the output variable and the type must be **External**.

![External type](https://developer.salesforce.com/media/voice-dev-guide/voice_attributes_type_external.png '{"class": "image-sm"}')

The **Destination key** can be whatever value you want to use as a variable later in your contact flow.

**See Also**

- [AWS Lambda Developer Guide](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html)

- [_Salesforce Help:_ Update Your Contact Center](https://help.salesforce.com/articleView?id=service.voice_update_cc.htm&type=5)
