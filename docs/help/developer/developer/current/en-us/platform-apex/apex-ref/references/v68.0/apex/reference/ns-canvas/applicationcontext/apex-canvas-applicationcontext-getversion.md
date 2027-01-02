---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f80c2c20da5d62cb031755002c293b77912d5b05e1885aea1426acb0198d01d2
title: getVersion()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-canvas/applicationcontext/apex-canvas-applicationcontext-getversion.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-applicationcontext-getversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 858c98b2fe4f2cfc74f56df12779b971e7a48c8505522f3adeac2fa041c8997a
products:
  - Salesforce Platform
---

# getVersion()

Retrieves the current version of the canvas app.

## Signature

`public String getVersion()`



## Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

## Usage

Use this method to get the current version of the canvas app. This value changes after you update and republish a canvas app in an organization. If you are in a Developer Edition organization, using this method always returns the latest version.

