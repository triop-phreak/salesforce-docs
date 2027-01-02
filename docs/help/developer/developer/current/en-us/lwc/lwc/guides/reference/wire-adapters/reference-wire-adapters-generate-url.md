---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3290d8cff51fc0c2d5acc4edae912a65f3fabf685d9dd4f95a1377e69c324cb7
title: generateUrl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-generate-url.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-generate-url.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13abfb9a3780147ec2e1d785e04af64bf34604ddb69934e6af17fdec44aacb63
products:
  - Salesforce Platform
---
# `generateUrl`

Generates and returns a URL for downloading a file in an LWR site in Experience Cloud.

## Syntax

```javascript
import { generateUrl } from "lightning/fileDownload";
const url = generateUrl(recordId);
window.open(url);
```

## Parameters

`recordID`—(Required) The record ID of the file (ContentDocument, ContentVersion, Attachment, or Document) to be downloaded.

## Returns

A URL for downloading a file.

## Usage

Authenticated users can download files they have access to. Guest users can download only ContentDocument files that they have access to through Library membership.

This code sample generates a URL for downloading a file.

```javascript
import { LightningElement, api } from "lwc";
import { generateUrl } from "lightning/fileDownload";

export default class Download extends LightningElement {
  @api recordId;
  url;

  handleClick() {
    this.url = generateUrl(this.recordId);
  }
}
```
