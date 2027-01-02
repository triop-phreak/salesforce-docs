---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8838ce75f46185287a9325cdc95e0c0b4d4171c413daad0fa245e3b23ba7567
title: Create a Triggered Send Using the Async API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/creating_a_triggered_send_using_the_async_api.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_triggered_send_using_the_async_api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99cda1e6f8387042840b965aae6f785879684dad788d0e55012da27744cc4855
products:
  - Marketing Cloud Engagement
---
# Create a Triggered Send Using the Async API

By using the async API, you can ensure that your call is queued and ready to execute after the call is completed, even if your network connection is interrupted. You can also prioritize triggered sends and use the `CorrellationID` and `ConversationID` objects to track an exchange of emails related to the triggered send.

This feature isn't enabled by default in most accounts. For more information about enabling this feature, contact your Account Executive.

## Sample .NET Code

```csharp
private void TriggeredAsync()
{
    SoapClient framework = new SoapClient();
    framework.ClientCredentials.UserName.UserName = "XXX";
    framework.ClientCredentials.UserName.Password = "XXX";
    String requestID;
    String status;
    TriggeredSend ts = new TriggeredSend();
    Subscriber sub = new Subscriber();
    TriggeredSendDefinition tsd = new TriggeredSendDefinition();
    sub.EmailAddress = "help@example.com";
    sub.SubscriberKey = "help@example.com";
    sub.CorrelationID = "help@example.com_SUB_11111"
    tsd.CustomerKey = "TEXTEXT";
    ts.TriggeredSendDefinition = tsd;
    ts.Subscribers = new Subscriber[] { sub };
    CreateOptions co = new CreateOptions();
    co.RequestType = RequestType.Asynchronous;
    co.RequestTypeSpecified = true;
    co.SendResponseTo = new AsyncResponse[1];
    co.SendResponseTo[0] = new AsyncResponse();
    co.SendResponseTo[0].RespondWhen = RespondWhen.OnCallComplete;
    co.SendResponseTo[0].RespondWhenSpecified = true;
    co.SendResponseTo[0].ResponseType = AsyncResponseType.email;
    co.SendResponseTo[0].ResponseAddress = "help@example.com";
    co.SendResponseTo[0].IncludeResults = true;
    co.SendResponseTo[0].IncludeResultsSpecified = true;
    co.SendResponseTo[0].IncludeObjects = true;
    co.SendResponseTo[0].IncludeObjectsSpecified = true;
    co.ConversationID = "HELP_CONVERSATION_11111";
    CreateResult[] cresults = framework.Create(co, new APIObject[] { ts }, out requestID, out status);
    foreach (CreateResult result in cresults)
    {
        Console.WriteLine(result.StatusMessage);
    }
    Console.WriteLine(requestID + ": " + status);
    //Readline pauses the output so you can see the results
    Console.ReadLine();
}
```

## Related Items

[Asynchronous Processing](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap_tech_articles_asynch.md)
