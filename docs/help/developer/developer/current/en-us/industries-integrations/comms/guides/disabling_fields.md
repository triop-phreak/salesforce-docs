---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a59e6e371e788952584a264b7b1bae8acdaa00250cc49f5b0ed7dd08ed7a56a
title: Disable Optional Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/disabling_fields.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/disabling_fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9414f330c5c3915ee8e412e30a493183de94b14db9453372386551669a8a1ded
products:
  - Communications
---
# Disable Optional Fields

If you are not utilising a node in the response, disable the fields in the Data Raptor to optimize the API's performance.

1. See custom metadata to find out the Integration Procedure (IP) used for the API and navigate to the IP in your Salesforce org.
2. Click the hyperlink icon next to the DR name.
3. Click **Transforms**.
4. Click the transform (input-output mapping) that you want to disable.
5. Select **Is Disabled**.
6. Click **Collapse**.
