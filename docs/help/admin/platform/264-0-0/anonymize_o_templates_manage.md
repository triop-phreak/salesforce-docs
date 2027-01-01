---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c17a87a39acf88cd92134c6fa858b36c63679ea751b9f02cd6b967c5a831ce7a
title: Manage Anonymization Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/anonymize_o_templates_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.anonymize_o_templates_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7e5b696764dbbcd222762673082e0ffd3b01acac3c84202e2989886578b2919
description: "From the Anonymize Templates tab, perform administrative actions on anonymization templates: Clone and Delete."
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Manage Anonymization Templates

From the Anonymize Templates tab, perform administrative actions on anonymization templates: Clone and Delete.

## Clone a Template

You can use the Clone option to create a new anonymization template.

1. In the Anonymize Templates tab, on the anonymization template you want to clone, click the three dots. A menu opens that lists the Anonymize, Clone, and Delete options. and Delete options.
2. Click Clone. The template configuration screen opens and contains the configuration of the cloned, anonymization template.

## Delete a Template

You can only delete anonymization templates that aren't being used in any seeding template. If an anonymization template that you want to delete is currently being used in one or more seeding templates, you must first delete the anonymization template from all of the affected seeding templates (by clearing the Anonymize Template field in the seeding template) and then you can delete the anonymization template.

1. In the Anonymize Templates tab, on the anonymization template you want to delete, click the three dots. A menu opens that lists the Anonymize, Clone, and Delete options. and Delete options.
2. Click Delete. A delete message is displayed.
3. Click Yes, delete it.