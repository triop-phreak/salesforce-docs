---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3d2095a4b25b64bb4fc696cdeef88de371eef9a764b91c7a780cd5e64f05ea0
title: getLocationUrl()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-canvas/environmentcontext/apex-canvas-environmentcontext-getlocationurl.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-environmentcontext-getlocationurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 483733e1dd3e7a1dca91165d4eeb479466f6843379732b420898e12b40afc5df
products:
  - Salesforce Platform
---

# getLocationUrl()

Retrieves the location URL of the canvas app.

## Signature

`public String getLocationUrl()`



## Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

## Usage

Use this method to obtain the URL of the page where the user accessed the canvas app. For example, if the user accessed your app by clicking a link on the Chatter tab, this method returns the URL of the Chatter tab, which would be similar to ‘https://_MyDomainName_.my.salesforce.com/\_ui/core/chatter/ui/ChatterPage’.

