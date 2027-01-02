---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 009d0c8bb79a45fd6de08a798dee7afa51b545d3cdbe0b0c75e1f6b55edfed60
title: Retrieve All Lists for a Send
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/retrieving_all_lists_for_a_send.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_all_lists_for_a_send.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f0b2bc0fa06407411f7ce20f4c2cbaab1968d64732df3a9bc3365778848f750
products:
  - Marketing Cloud Engagement
---
# Retrieve All Lists for a Send

This page contains information about retrieving all lists for a send.

## Why Retrieve All Lists for a Send

By retrieving all lists for a specific send, you can understand which lists and which subscribers received the send.

## How To Retrieve All Lists for a Send

Use the sample code below as an example for constructing your own API call.

### Sample .NET Code

```
// Specify the SendID SimpleFilterPart listSendFilter = new SimpleFilterPart();
listSendFilter.Property = "SendID";
listSendFilter.SimpleOperator = SimpleOperators.equals;
listSendFilter.Value = new string[] { "2057" };
// Create the RetrieveRequest
RetrieveRequest request = new RetrieveRequest();
request.ObjectType = "ListSend";
request.Filter = listSendFilter;
request.Properties = new string[] { "Client.ID", "SendID", "List.ID", "List.ListName", "Duplicates", "InvalidAddresses", "ExistingUndeliverables", "ExistingUnsubscribes", "HardBounces", "SoftBounces", "OtherBounces", "ForwardedEmails", "UniqueClicks", "UniqueOpens", "NumberSent", "NumberDelivered", "Unsubscribes", "MissingAddresses" };
// Execute the Retrieve
APIObject[] results;
string requestID;
string status = integrationFramework.Retrieve(request, out requestID, out results);
// Output the results
System.Text.StringBuilder sb = new System.Text.StringBuilder();
sb.Append("List Send Summary");
sb.AppendFormat("\nOverall result: {0}.  RequestID: {1}", status, requestID);
// Print out results for each object retrieved
for (int cntr = 0; cntr < results.Length; cntr++)
{
    sb.Append(string.Format("\n ---- Index {0}", cntr));
    ListSend id = results[cntr] as ListSend;
    sb.Append("\n Duplicates: " + id.Duplicates);
    sb.Append("\n ExistingUndeliverables: " + id.ExistingUndeliverables);
    sb.Append("\n ExistingUnsubscribes: " + id.ExistingUnsubscribes);
    sb.Append("\n ForwardedEmails: " + id.ForwardedEmails);
    sb.Append("\n HardBounces: " + id.HardBounces);
    sb.Append("\n InvalidAddresses: " + id.InvalidAddresses);
    sb.Append("\n MissingAddresses: " + id.MissingAddresses);
    sb.Append("\n NumberDelivered: " + id.NumberDelivered);
    sb.Append("\n NumberSent: " + id.NumberSent);
    sb.Append("\n OtherBounces: " + id.OtherBounces);
    sb.Append("\n SendID: " + id.SendID);
    sb.Append("\n SoftBounces: " + id.SoftBounces);
    sb.Append("\n UniqueClicks: " + id.UniqueClicks);
    sb.Append("\n UniqueOpens: " + id.UniqueOpens);
    sb.Append("\n Unsubscribes: " + id.Unsubscribes);
    sb.Append("\n List Name: " + id.List.ListName);
    sb.Append("\n");
}
Console.WriteLine(sb.ToString());
```

### Output

```
List Send Summary Overall result: OK.
RequestID: 0feb70b2-f73b-4b85-b012-96b0c855407f  ----  Index 0
Duplicates: 0ExistingUndeliverables: 0
ExistingUnsubscribes: 0
ForwardedEmails: 0
HardBounces: 0
InvalidAddresses: 0
MissingAddresses: 0
NumberDelivered: 4
NumberSent: 4
OtherBounces: 0
SendID: 2057
SoftBounces: 0
UniqueClicks: 1
UniqueOpens: 0
Unsubscribes: 1
List Name: Me
```
