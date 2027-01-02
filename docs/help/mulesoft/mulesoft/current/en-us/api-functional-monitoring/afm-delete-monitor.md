---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4722019ae3bce955068641bf451f4b829257d7de332c2768f1d9f8dfdb432d91
title: Deleting Monitors
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-functional-monitoring/afm-delete-monitor.md
canonical_url: https://docs.mulesoft.com/api-functional-monitoring/afm-delete-monitor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 77815e0bda39672fc79eda9c2753b6749ab98615d46ee22f67e2abc2d6f32185
description: MuleSoft Documentation Site
products:
  - API Functional Monitoring
latest: true
---
---
product: API Functional Monitoring
---

# Deleting Monitors

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Although you can easily delete unnecessary monitors, there is no cost in keeping them.

## Before You Begin

Ensure that your user ID has the following permission set in Access Management:

- **Exchange > Exchange Administrator**

See [Manage Permissions](https://docs.mulesoft.com/access-management/managing-permissions).

## Delete a Monitor

Delete a monitor either from the homepage or from its detail page.

To delete a monitor from the homepage:

1.  Hover over the test to delete.

2.  Click **Delete** (![afm ui trash button](/mulesoft/current/en-us/api-functional-monitoring/_images/afm-ui-trash-button.png)).

3.  In the **Delete Monitor** dialog, click **Delete**.

To delete a monitor from its detail page:

1.  Select the monitor that you want to delete.

2.  Click the monitor.

3.  Click **More** (![afm ui more button](/mulesoft/current/en-us/api-functional-monitoring/_images/afm-ui-more-button.png)) > **Delete Monitor**.

4.  In the **Delete Monitor** dialog, click **Delete**.

    The monitor and its schedules are deleted. The workers provisioned for the schedules are also
    deleted, and their consumed resources are made available to other workers.
