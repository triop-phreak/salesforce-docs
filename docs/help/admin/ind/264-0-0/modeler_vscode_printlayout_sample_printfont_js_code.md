---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16268abe6f646eab8c4cf46f6e932fd7c02da72cf48cddd9015515b625b4c4dc
title: Sample Code for PrintFont.js
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_printlayout_sample_printfont_js_code.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlayout_sample_printfont_js_code.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2962ae46eb8df88455290512b1ed95997e8babbdaaf8aa0657e3af84ad47125
description: Use the code snippets to configure PrintFont.js to set up custom font.
products:
  - Consumer Goods
release: "264"
---
# Sample Code for PrintFont.js

Use the code snippets to configure PrintFont.js to set up custom font.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

PrintFont.js with a single font type configuration.

```
"use strict";
//define required font types
const regularFont = "#base64-encoded regular PrintFont data#"

//build object using font types and return
return{
 "Regular": regularFont,
 "Italic": regularFont,
 "Bold": regularFont,
 "BoldItalic": regularFont
 } ;
```

PrintFont.js configuration with two font types.

```
"use strict";
 
// define required font types
const regularFont = "#base64-encoded regular PrintFont data#";
const italicFont = "#base64-encoded italic PrintFont data#";
 
// build font object using font types and return
return {
 "Regular": regularFont,
 "Italic": italicFont,
 "Bold": regularFont,
 "BoldItalic": italicFont 
};
```

PrintFont.js configuration with four font types.

```
"use strict";

//define required font types
const regularFont = "#base64-encoded regular PrintFont data#";
const italicFont = "#base64-encoded italic PrintFont data#";
const boldFont = "#base64-encoded bold PrintFont data#";
const boldItalicFont = " #base64-encoded bold-italic PrintFont data#";

//build object using font types and return
return{
 "Regular": regularFont,
 "Italic": italicFont,
 "Bold": boldFont,
 "BoldItalic": boldItalicFont
 } ;
```