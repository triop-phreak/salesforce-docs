---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19dd1d38cae94363384ee665a2fa0f96e25afd68d9119cc7b6df1c6da91b4d36
title: Select the Contents of a Portfolio Folder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/selecting_the_contents_of_a_portfolio_folder.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/selecting_the_contents_of_a_portfolio_folder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d31e4b721148e72f8ab7738dadb53c1161e9c707cd57f1697d1650c5401717b
products:
  - Marketing Cloud Engagement
---
# Select the Contents of a Portfolio Folder

Marketing Cloud Engagement has a new model for storing, finding, managing, creating, sharing, and distributing all content-related objects. Access the objects created with the new Content Builder tools using the REST API. Your existing SOAP API integrations only function with the Classic tools.

This page contains information about retrieving and selecting object contained within the Portfolio and associated subfolders of an account.

## Why Select the Contents of a Portfolio Folder

You can use the Retrieve call to return information about the object contained within the Portfolio or a subfolder and use it as part of other calls, including creating and sending email messages.

## How to Select Contents of a Portfolio Folder

Use the sample code below as a model for your own call. Remember that the Portfolio contains folders; if a folder isn't specified, all Portfolio items for the account are returned.

### Sample .NET Code

```java

string requestID;
// Filter by the Folder/Category
SimpleFilterPart sfp = new SimpleFilterPart();
sfp.Property = "CategoryID";
sfp.SimpleOperator = SimpleOperators.equals;
sfp.Value = new string[] { "6437" };
// Create the RetrieveRequest object
RetrieveRequest request = new RetrieveRequest();
request.ObjectType = "Portfolio";
request.Filter = sfp;
request.Properties = new string[] { "ObjectID", "CustomerKey", "Client.ID", "CategoryID", "FileName", "DisplayName", "Description", "TypeDescription", "IsUploaded", "IsActive", "FileSizeKB", "ThumbSizeKB", "FileWidthPX", "FileHeightPX", "FileURL", "ThumbURL", "CacheClearTime"};
// Execute the Retrieve
APIObject[] results;
string status = integrationFramework.Retrieve(request, out requestID, out results);
// Output the results
System.Text.StringBuilder sb = new System.Text.StringBuilder();
sb.Append("Portfolio Summary");
sb.AppendFormat("\nOverall result: {0}.  RequestID: {1}", status, requestID);
// Print out results for each retrieved object
for (int cntr = 0; cntr < results.Length; cntr++)
{
    sb.Append(string.Format("\n ---- Index {0}", cntr));
    Portfolio id = results[cntr] as Portfolio;
    sb.Append("\n CategoryID: " + id.CategoryID);
    sb.Append("\n DisplayName: " + id.DisplayName);
    sb.Append("\n FileHeightPX: " + id.FileHeightPX);
    sb.Append("\n FileName: " + id.FileName);
    sb.Append("\n FileURL: " + id.FileURL);
    sb.Append("\n FileWidthPX: " + id.FileWidthPX);
    sb.Append("\n IsUploaded: " + id.IsUploaded);
    sb.Append("\n IsActive: " + id.IsActive);
    sb.Append("\n ThumbSizeKB: " + id.ThumbSizeKB);
    sb.Append("\n ThumbURL: " + id.ThumbURL);
    sb.Append("\n TypeDescription: " + id.TypeDescription);
    sb.Append("\n");
}
Console.WriteLine(sb.ToString());

```

### Output

```
Porfolio Summary Overall result: OK.
RequestID: af2ff633-1a4d-4e42-98d4-1f36edcd1851 ---- Index 0
CategoryID: 6437
DisplayName: Gravatar_25
FileHeightPX: 0
FileName: Gravatar_25.jpg
FileURL: m/1/Gravatar_25.jpg
FileWidthPX: 0
IsUploaded: False
IsActive: True
ThumbSizeKB: 0
ThumbURL: m/1/thumb/jpg/Gravatar_25.jpg
TypeDescription:   ---- Index 1
CategoryID: 6437
DisplayName: software
FileHeightPX: 0
FileName: software.gif
FileURL: m/1/software.gif
FileWidthPX: 0
IsUploaded: False
IsActive: True
ThumbSizeKB: 0
ThumbURL: m/1/thumb/gif/software.jpg
TypeDescription:

```

## Related Items

- [REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/content-api.md)
- [Retrieve Method](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieve.md)
