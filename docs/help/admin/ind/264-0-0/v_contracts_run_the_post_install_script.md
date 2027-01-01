---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f66ddfa477acc349f6e15df00c13468ac11147c42a22827c213457ec7787053
title: Run the Post-Install Script
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_run_the_post_install_script.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_run_the_post_install_script.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72672b8900d605adcbc5e3e5ef650cfaee033001cee979d36d9b0bb43bf2504c
description: When you run the following script, your custom font is added to the main font file.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Run the Post-Install Script

When you run the following script, your custom font is added to the main font file.

In the Developer Console, run the following script:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

Replace <fontname> with the name of the font, replace <namespace> with the namespace of your company's org, and replace <classname> with Salesforce Industries or Foundation DocGen specific class as shows in the examples.

Run this script:

```
Set<String> fonts = new Set<String>();fonts.add('<fontname>');<namespace>.<classname>;
```

**Example of a custom font script for Salesforce Industries**

```
Set<String> fonts = new Set<String>();
fonts.add('cs_vlocity_webfonts_publicsans);
<namespace>.CmPostInstallClass.asyncProcessCustomFontFiles preparePdfFontLibrary(fonts);
```

**Example of a custom font script for Omnistudio DocGen**

```
Set<String> fonts = new Set<String>();
fonts.add('cs_vlocity_webfonts_cousine');
<namespace>.DocgenPostInstallClass.processCustomFontFiles(fonts);
```