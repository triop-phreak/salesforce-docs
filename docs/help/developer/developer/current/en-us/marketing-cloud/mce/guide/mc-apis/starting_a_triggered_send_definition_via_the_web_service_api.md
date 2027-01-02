---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41f519f59a8bdcb1ae10a54c2f0a2abd7350ab3db03c0e6171c167110dd94ce8
title: Start a Triggered Send Definition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/starting_a_triggered_send_definition_via_the_web_service_api.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/starting_a_triggered_send_definition_via_the_web_service_api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c34fb7423fd289bf338ff630151a9e503ed2f4d6defd1102a6e5c018b38dfa22
products:
  - Marketing Cloud Engagement
---
# Start a Triggered Send Definition

Before you can use a triggered send definition, you must start it. When the triggered send definition is started, it can begin to receive information.

Use these code examples to create your own API calls.

## .NET Code Example

```csharp
/**
    * Change Triggered Send status to Active using Update call
    */
     public void testUpdateTriggeredSendDefinitionStatusToActive()
        {
            TriggeredSendDefinition definition = new TriggeredSendDefinition();
            definition.CustomerKey = "Definition_Key";
            ClientID clientID = new ClientID();
            clientID.PartnerClientKey = "partnerkey_subaccount_2"; //this is sub-accounts partner-key
            //Tell system to create this definition in Sub-account
            definition.Client = clientID;
            //tells system that its ready to send emails now
            definition.TriggeredSendStatus = TriggeredSendStatusEnum.Active;
            definition.TriggeredSendStatusSpecified = true; //.Net specific
            APIObject[] apiobjects = { definition };

            soapClient.Update(new UpdateOptions(), apiobjects, out requestID, out overallStatus);
            Console.Write("Results ::: " + overallStatus);
        }
```

## See Also

- _Salesforce Help_: [Triggered Send Definition](https://help.salesforce.com/articleView?id=mktg.mc_es_triggered_emails.htm)
