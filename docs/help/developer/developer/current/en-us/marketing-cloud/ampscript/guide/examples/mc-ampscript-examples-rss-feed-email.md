---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15fb6db914af54f6b33c80b8f66bcc29a18b30b53d063559245ff0fae42922f8
title: Include Content from an RSS Feed in an Email Message
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/guide/examples/mc-ampscript-examples-rss-feed-email.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/guide/mc-ampscript-examples-rss-feed-email.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0716cb3751bab89dee76204719a2d600951fad0a571b64fb47acd3de83e83d2
products:
  - Marketing Cloud Engagement
---
# Include Content from an RSS Feed in an Email Message

RSS feeds are XML-based lists of the latest articles published on a website or other content source. You can use AMPscript to pull content from an RSS feed and add that content to an email message. An advantage of this approach is that AMPscript retrieves content from the RSS feed at send time, ensuring that the content you add to the email is as current as possible.

## Basic Code Example

In this example, the AMPscript takes the five most recent entries from the feed and includes them in the email. The `@xml` variable pulls in the content area with the content syndication, while the other variables pull information from the feed to include in the email. The For loop in the email counts how many times articles have been pulled from the feed and stops after adding five articles to the message.

In the body of the email message, include this code example.

```AMPscript
%%[
  Var @xml, @titles, @title, @descs, @desc, @links, @link, @cnt
  Set @xml = HTTPGet("https://example.com/xmlfile.xml")
  Set @titles = BuildRowsetFromXML(@xml,"//item/title",1)
  Set @descs = BuildRowsetFromXML(@xml,"//item/description",1)
  Set @links = BuildRowsetFromXML(@xml,"//item/link",1)

  If RowCount(@titles) > 5 then
    Set @rows = 5
  Else
    Set @rows = RowCount(@titles)
  EndIf

  If @rows >= 1 then
    For @cnt = 1 to @rows do
      Set @title = Field(Row(@titles,@cnt),"Value")
      Set @desc = Field(Row(@descs,@cnt), "Value")
      Set @link = Field(Row(@links,@cnt), "Value")
]%%

<div style="border: 1px solid #444; background-color: #F7F7F7; margin: 0.76em 0; padding: 0.76em;">
  <h1 style="font: bold normal 1.0em Arial, Helvetica, sans-serif;"><a href="%%=RedirectTo(@link)=%%" alias="%%=v(@title)=%%" title="%%=v(@title)=%% style="color: #000;">%%=v(@title)=%%</a></h1>
  <span style="font: normal normal 0.76em Arial, Helvetica, sans-serif; color: #444;">%%=v(@desc)=%%</span>
</div>

%%[
    Next @cnt
  EndIf
]%%
```

You can modify the HTML in the example to fit the formatting of your email message. To make sure that the message pulls the correct content and that the content is formatted correctly, always send emails before you send to your customers.

If the RSS feed contains HTML formatting, remove any AMPscript from the text version of the email, and provide the VAWP URL. If you don’t make these changes, the email fails.

## Code Example that Removes Colons from RSS Data

If you reference a node that includes a colon, the AMPscript function returns an error. This code example uses the [Replace()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-string/mc-ampscript-reference-string-replace.html) function to remove the colon so that you can successfully add content from your RSS feed to your emails.

```AMPscript
%%[
  Var @xml, @xml1, @titles, @title, @descs, @desc, @links, @link, @cnt
  Set @xml1 = HTTPGet("https://example.com/xmlfile.xml")
  Set @xml = Replace(@xml1,'content:encoded','contentencoded')
  Set @titles = BuildRowsetFromXML(@xml,"//item/title",1)
  Set @descs = BuildRowsetFromXML(@xml,"//item/contentencoded",1)
  Set @links = BuildRowsetFromXML(@xml,"//item/link",1)

  If RowCount(@titles) > 5 then
    Set @rows = 5
  Else
    Set @rows = RowCount(@titles)
  EndIf

  If @rows >= 1 then
    For @cnt = 1 to 5 do
      Set @title = Field(Row(@titles,@cnt),"Value")
      Set @desc = Field(Row(@descs,@cnt), "Value")
      Set @link = Field(Row(@links,@cnt), "Value")
]%%

<div style="border: 1px solid #444; background-color: #F7F7F7; margin: 0.76em 0; padding: 0.76em;">
  <h1 style="font: bold normal 1.0em Arial, Helvetica, sans-serif;"><a href="%%=RedirectTo(@link)=%%" alias="%%=v(@title)=%%" title="%%=v(@title)=%%" style="color: #000;">%%=v(@title)=%%</a></h1>
  <span style="font: normal normal 0.76em Arial, Helvetica, sans-serif; color: #444;">%%=v(@desc)=%%</span>
</div>

%%[
     Next @cnt
  EndIf
]%%
```

## See Also

- [HTTPGet()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-http/mc-ampscript-reference-http-get.html) function reference
- [BuildRowsetFromXML()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-content/mc-ampscript-reference-content-build-rowset-from-xml.html) function reference
- [Field()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-data-extension/mc-ampscript-reference-data-extension-field.html) function reference
- [Row()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-data-extension/mc-ampscript-reference-data-extension-row.html) function reference
- [Replace()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-string/mc-ampscript-reference-string-replace.html) function reference
