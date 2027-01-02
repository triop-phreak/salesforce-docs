---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3030711a554706061623f52db0d701fd919b4c7857420b29d8a1bf6e9de2c83
title: Retrieve All Links for a Send
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/retrieving_all_links_for_a_send.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_all_links_for_a_send.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29332d6e585ec7c1c707ee33f8561f4e63155759b6e3419b123d4bc776995d28
products:
  - Marketing Cloud Engagement
---
# Retrieve All Links for a Send

This page contains information about retrieving all links for a send.

## Why Retrieve All Links for a Send

By retrieving all links for a send, you can see which links are included in your email and how your subscribers have interacted with those links. For example, you can retrieve information relating to clicks on a specific link, allowing you to take action related to those click numbers.

## How To Retrieve All Links for a Send

Use the sample code below as an example to construct your own API calls.

### Sample .NET Code

```
// Filter by SendID SimpleFilterPart listSendFilter = new SimpleFilterPart();
listSendFilter.Property = "SendID";
listSendFilter.SimpleOperator = SimpleOperators.equals;
listSendFilter.Value = new string[] { "2057" };
// Create the RetrieveRequest
RetrieveRequest request = new RetrieveRequest();
request.ObjectType = "LinkSend";
request.Filter = listSendFilter;
request.Properties = new string[] { "ID", "SendID", "Client.ID", "Client.PartnerClientKey", "Link.ID", "Link.TotalClicks", "Link.UniqueClicks", "Link.URL", "Link.Alias" };
// Execute the Retrieve
APIObject[] results;
string status = integrationFramework.Retrieve(request, out requestID, out results);
// Output the results
System.Text.StringBuilder sb = new System.Text.StringBuilder();
sb.Append("Link Send Summary");
sb.AppendFormat("\nOverall result: {0}.  RequestID: {1}", status, requestID);
// Print out results for each new object created
for (int cntr = 0; cntr < results.Length; cntr++)
{
       sb.Append(string.Format("\n ---- Index {0}", cntr));
       LinkSend id = results[cntr] as LinkSend;
       sb.Append("\n SendID: " + id.SendID);
       sb.Append("\n Link.ID: " + id.Link.ID);
       sb.Append("\n Link.TotalClicks: " + id.Link.TotalClicks);
       sb.Append("\n Link.UniqueClicks: " + id.Link.UniqueClicks);
       sb.Append("\n Link.URL: " + id.Link.URL);
       sb.Append("\n Link.Alias: " + id.Link.Alias);
       sb.Append("\n");
}
Console.WriteLine(sb.ToString());
```

### Output

```
Link Send Summary Overall result: OK.
RequestID: 0dc6c6a8-dc74-4c69-a3de-48297304fd0e ---- Index 0
SendID: 2057
Link.ID: 5658
Link.TotalClicks: 2
Link.UniqueClicks: 1
Link.URL: http://click.preview.exacttarget.com/unsub_center.aspx
Link.Alias: Unsubscribe
```
