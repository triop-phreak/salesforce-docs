---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac0e6905005513aeb317c7bdd967623b4e4329cdeea7afcb2282db49c2946697
title: Keep the InvokeTelephonyIntegrationApiFunction Lambda Function Warm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lambda-keep-warm.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-keep-warm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ae9b583e2e271a664352edd46a81707193b7f70cd23e8be75775c56ef556307
products:
  - Service Cloud Voice
---

# Keep the InvokeTelephonyIntegrationApiFunction Lambda Function Warm

When a Lambda function hasn’t been invoked after a period of time, the AWS framework unloads the function from memory. The next time the function is invoked, it is “cold” and takes longer to load into memory. This delay can cause a timeout in the contact flow. These instructions describe how to keep your Lambda function “warm” using a Lambda function trigger.

1.  In Amazon Connect, search for the Lambda function page.

    ![Search for Lambda](https://developer.salesforce.com/media/voice-dev-guide/voice_lambda_search.png)

2.  From the AWS Lambda function page, select the **InvokeTelephonyIntegrationApiFunction** Lambda function.

    ![List of lambda functions](https://developer.salesforce.com/media/voice-dev-guide/voice_lambda_warm_functions.png)

    **note:** The Lambda function has your contact center name as the prefix.

3.  Copy the name of the function to your clipboard so that you can create a unique name for your rule later.

4.  From the function overview page, select the **Configuration** tab (1). Click the **Triggers** subtab in the sidebar (2). To create a trigger, click the **Add trigger** button (3).

    ![Add trigger button](https://developer.salesforce.com/media/voice-dev-guide/voice_lambda_warm_trigger.png)

5.  From the Trigger configuration page, search for the EventBridge trigger and select it.

    ![EventBridge trigger](https://developer.salesforce.com/media/voice-dev-guide/voice_lambda_warm_eventbridge.png)

6.  Set up your trigger so that it runs every five minutes using the following values.

    ![Trigger configuration](https://developer.salesforce.com/media/voice-dev-guide/voice_lambda_warm_trigger_config.png)

    1.  For the **Rule**, select **Create a new rule**.

    2.  For the **Rule name**, specify something globally unique. We suggest the prefix “WarmEvent-” plus the unique name of your InvokeTelephonyIntegrationApiFunction Lambda function that you previously copied to the clipboard.

    3.  For the **Rule type**, specify **Schedule expression**.

    4.  For the schedule expression, specify `rate(5 minutes)`. This expression ensures that the Lambda is called every five minutes.

    5.  To add this new trigger, click the **Add** button.


The **InvokeTelephonyIntegrationApiFunction** Lambda function automatically detects when it’s being executed by a scheduled event trigger and only performs enough processing to stay warm.

**See Also**  


-   [Amazon EventBridge](https://aws.amazon.com/eventbridge/)

