---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a62994b970ed523e86fd3ebc25a49290789a0aa618a9314617054d9271b671d
title: Retrieve Audience of Send Definition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/retrieving_audience_of_send_definition.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_audience_of_send_definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5037cb825f0805b66f414d3cacecfc8bc8bf9a1f5c1636fb04c9252bf6216a1
products:
  - Marketing Cloud Engagement
---
# Retrieve Audience of Send Definition

This page contains sample code illustrating how to retrieve the audience of an email send definition using the SOAP API.

## Why Retrieve the Audience of a Email Send Definition

You can view all subscribers to whom an email send definition was targeted by retrieving the audience of a send definition.

## How To Retrieve the Audience of an Email Send Definition

Use the sample code below as an example to create your own API call.

### Sample .NET Code

```java
// 1. Create the request object
RetrieveRequest request = new RetrieveRequest();
request.ObjectType = "EmailSendDefinition";
SimpleFilterPart idFilter = new SimpleFilterPart();

// create the simple filter.
idFilter.Property = "CustomerKey";
idFilter.SimpleOperator = SimpleOperators.equals;
idFilter.Value = new string[] { "228" };
request.Filter = idFilter; // comment out this line to get all EmailSendDefinitions
// EmailSendDefinition supports SendDefinition list property in Retrieve calls.
request.Properties = new string[]  { "Name","Description","Email.ID","SendDefinitionList" // This is the new property };
// Invoke the Web Service
APIObject[] results;
proxy = ExactTarget.Integration.Helper.GetInterfaceProxy(mobjETPrincipal);
string status = proxy.Retrieve(request, ref requestID, out results);
// Print out overall results
System.Text.StringBuilder sb = new System.Text.StringBuilder();
sb.Append("Retrieve Send");
sb.AppendFormat("\nOverall result: {0}.  RequestID: {1}", status, requestID);
Console.WriteLine(sb.ToString());
// Print out results for each new object created
for (int cntr = 0; cntr < results.Length; cntr++)
{
sb.Append(string.Format("\nIndex {0}", cntr));
EmailSendDefinition ESD= results[cntr] as EmailSendDefinition;
sb.Append("\n ID: " + ESD.Name);
sb.Append("\n Name: " + ESD.Description);
sb.Append("\n EmailID: " + ESD.Email.ID);
// Get SendDefinitionLists for each EmailSendDefinition
foreach (SendDefinitionList SDL in ESD.SendDefinitionList)
{         sb.Append("\n SendDefinitionListType ID: " + SDL.SendDefinitionListType);
    sb.Append("\n SendDefinitionList ID: " + SDL.List.ID);
}
sb.Append("\n");
}
Console.WriteLine(sb.ToString());

```
