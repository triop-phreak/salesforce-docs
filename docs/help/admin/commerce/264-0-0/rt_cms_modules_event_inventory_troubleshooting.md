---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f53fcbde2f8d8e23c80b1beba4fbf2bb7f8f75965d0c57a46fad9286caee5647
title: Event Inventory Export Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_event_inventory_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_event_inventory_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 448d32573667f087612f5cac17c7ef0a50c6ccd2f41e89bfa87ed7c966fd3f06
description: Resolve issues by verifying complete file uploads and checking feed logs for errors.
products:
  - Commerce
release: "264"
---
# Event Inventory Export Troubleshooting

Resolve issues by verifying complete file uploads and checking feed logs for errors.

If setting up a new Inventory Event Export Job in CMS, if the file is delivered in extension `.part`, this can indicate the file wasn't uploaded completely. This can also be due to a broken connection by the server resulting in a partial transfer. If this occurs, try a full file extension.

In case the file isn't uploaded to your destination, check **Feeds > Feed Logs** to make sure that ASN was received without any errors.

If no ASN issues, check **Inventory Export Events** under **Feeds > Export Logs**.

If there are no logs showing up in the CMS export logs (**Feeds > Export Logs**) for inventory events, switch `async.adjust.inventory.on.submit.order` in store settings as TRUE.