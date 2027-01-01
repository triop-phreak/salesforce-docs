---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f24f8fcffe7c98b7fcc48d51e6be4e5020cb7c4cef400af8b72d13b4d79f719d
title: Ensure steptypes.json Files Are Valid for Custom Job Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_release_25_4_validate_steptypes_json.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_release_25_4_validate_steptypes_json.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cfc8c9f96d130068414eb5942d942d2d55f78f96be2903aa5a05c5b337fe504
description: With the 25.4 B2C Commerce release, only valid steptypes.json files are supported. This change enhances the reliability of your custom job steps and reduces runtime errors, ensuring smoother job processes.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Ensure steptypes.json Files Are Valid for Custom Job Steps

With the 25.4 B2C Commerce release, only valid steptypes.json files are supported. This change enhances the reliability of your custom job steps and reduces runtime errors, ensuring smoother job processes.

**Why:** nvalid steptypes.json files have introduced additional complexity and support issues, often requiring third-party tools to process. By deprecating support for invalid files, we prioritize trust and reliability, ensuring that your custom job steps run smoothly without unexpected errors.

**How:** To validate steptypes.json files, in Business Manager, select **Administration** | **Operations** | **Job Step Types** | **. The module lists all available steptypes.json files from the custom code and shows if a file is valid.**

**

- Valid Files: use the custom code cartridges in your job processes.
- Invalid Files: fix the error in the custom code cartridges before using in your job processes.

**