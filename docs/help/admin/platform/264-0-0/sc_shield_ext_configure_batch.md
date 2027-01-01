---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f69b2efc7c0f3408ca003f1dd2e00f2c0556ad74d1487518ec4a476569c1e94d
title: Update the Batch Configuration Custom Metadata Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sc_shield_ext_configure_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sc_shield_ext_configure_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0414d0388da4ad082bb4b7bbc6b91e5c07cc21a41be7c713c51d6df004ce6ff0
description: Batch Configuration Custom Metadata Type is included with Secure to handle issues that rise with certain Managed Package features within larger Salesforce orgs. Enabling the Custom Metadata Type with unique configurations enable, for example, specific jobs to finish without timeout errors, or load pages faster in some apps.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Update the Batch Configuration Custom Metadata Type

Batch Configuration Custom Metadata Type is included with Secure to handle issues that rise with certain Managed Package features within larger Salesforce orgs. Enabling the Custom Metadata Type with unique configurations enable, for example, specific jobs to finish without timeout errors, or load pages faster in some apps.

## Locate Hidden Settings

Hidden settings can be accessed by users with the proper permissions in Salesforce.

1. From Setup, in the Quick Find box, enter Custom Metadata, and then select Custom Metadata Types. The Custom Metadata Types list is displayed.
2. Locate “Batch Configuration” and click the Manage Records link to the left of it.
3. Click the New button to create a new Batch Configuration.
4. A template is displayed, providing all the options available for a new Batch Configuration.

## Access the Page Layout Editor

Not all batch configuration options are shown by default. In addition, as new features are added you might need to access the Page Layout Editor and manually add them to the page layout.

1. From Setup, in the Quick Find box, enter Custom Metadata, and then select Custom Metadata Types. The Custom Metadata Types list is displayed.
2. Locate “Batch Configuration” and click on the label.
3. On the next window, scroll down to the Page Layouts section and click Edit.
4. Use the layout editor at the top to drag and drop the missing options to the appropriate fields.
5. Click Save. The missing options are now available for use.