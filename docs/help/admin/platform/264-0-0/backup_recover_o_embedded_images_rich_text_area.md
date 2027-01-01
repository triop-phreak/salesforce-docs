---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bfe84379539cbbfc4e848d4c335290e6a518e5d5a020beade672dfc40d26228
title: Embedded Images in Rich Text Areas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_embedded_images_rich_text_area.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_embedded_images_rich_text_area.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 368b80a89c0e0bb7ad5961b9728630781dce6ee55a86cbc243e80afeb4f31a8f
description: A rich field type in Salesforce is a field type where users can enter formatted text and add images and links.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Embedded Images in Rich Text Areas

A rich field type in Salesforce is a field type where users can enter formatted text and add images and links.

## Overview

To back up an embedded image, you must have a record with an image embedded in a rich text area field conforming to the following pattern for HTML <img> tag parameters.

## Pattern for HTML <img> Tag Parameters

The rich text area field contains the image in the form of an HTML <img> tag containing parameters in a structured format as follows:

```
<img src="https://yourinstance.salesforce.com/servlet/rtaImage?
        eid=[15-character ID]&amp;
        feoid=00N[12-character field ID]&amp;
        refid=0EM[12-character reference ID]">
        </img>
```

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_warning.png)

Warning The <img> parameters must follow this pattern for the embedded image to back up.

## Example of an <img> Tag in a Rich Text Area

The following example shows an <img> tag from a rich text area field:

```
 <img alt="Sarah Loehr." 
           src="https://MyDomainName.file.force.com/servlet/rtaImage?
           eid=00QRM000003ZfDb&amp;
           feoid=00NRM000001E73j&amp;
           refid=0EMRM00000002Ip">
        </img>
```

For further information see the Salesforce article, [Get an Image from a Rich Text Area Field](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_sobject_rich_text_image_retrieve.htm).

## Embedded Images in EmailMessages

Since embedded images are references to an Attachment or ContentVersion object containing the image, when restoring an EmailMessage with an embedded image in its HTMLBody, it can be pointing to an Attachment or ContentVersion that was restored alongside it.

When the Attachment or ContentVersion is restored, it will have a new Id. This means that the reference in the embedded image no longer points to the correct Attachment or ContentVersion, resulting in the image being broken in the restored EmailMessage.