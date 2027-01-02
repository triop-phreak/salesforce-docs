---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac2bb7e8d6aa6225a08e06359fb3d058b9db9fce9795d43f10886abf51d8a0d9
title: Minimum Asynchronous Requirement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/async_guide_min_requirement.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/async_guide_min_requirement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fc4a0713a0f52d8d45642a36c14f1260a814db4bab94351858eaf1a59ba0880
products:
  - Marketing Cloud Engagement
---
# Minimum Asynchronous Requirement

To make an asynchronous API call, identify it as asynchronous using one of these wrappers.

## C# Example



```csharp
CreateOptions co = new CreateOptions();
co.RequestType = RequestType.Asynchronous;
co.RequestTypeSpecified = true;
CreateResult[] results = integrationFramework.Create(co, new APIObject[] { sub }, out requestID, out status);
```



## SOAP Envelope

```xml
<soap:Body>
    <CreateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
        <Options>
            <RequestType>Asynchronous</RequestType>
        </Options>
...
```
