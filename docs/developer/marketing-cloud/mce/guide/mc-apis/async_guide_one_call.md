---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b0e9c244b7de30c7c9bcbbf1ff077a6ca6337b8f564e7808b3322f726dad489
title: Identify One Call Using CreateOptions and ConversationID
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/async_guide_one_call.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/async_guide_one_call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcf92f7e26487fb1fcbf73f5b2c1f69a60720bb0d945cbbfa034fba0af38ff70
products:
  - Marketing Cloud Engagement
---
# Identify One Call Using CreateOptions and ConversationID

A request can have an external unique identifier, typically the ConversationID. If you don't specify a ConversationID, include the RequestID. Using this approach provides these added benefits:

- Results are available for calls using external identifiers
- Data is protected from replayed API calls

## C# Example



```cs
CreateOptions co = new CreateOptions();
co.RequestType = RequestType.Asynchronous;
co.RequestTypeSpecified = true;
co.ConversationID = "123456"; // or any other unique string
CreateResult[] results = integrationFramework.Create(co, new APIObject[] { ts }, out requestID, out status);
```

## SOAP Envelope



```xml
<soap:Body>
    <CreateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
        <Options>
            <RequestType>Asynchronous</RequestType>
            <ConversationID>123456</ConversationID>
        </Options>
...
```
