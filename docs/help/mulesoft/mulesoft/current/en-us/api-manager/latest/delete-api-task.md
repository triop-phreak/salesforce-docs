---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 06003ce41d261cbf7245215c726a41d4add1fde594e3db2469575c778c129f43
title: Delete API Instances
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-manager/latest/delete-api-task.md
canonical_url: https://docs.mulesoft.com/api-manager/latest/delete-api-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ffa89ea85ea554b2c750d93033eabbab52538e1459e3dab54d58d4dce0e2477e
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
---
product: API Manager
version: 2.x
is-latest-version: true
---

# Delete API Instances

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can delete an API instance and its version if you no longer need to manage it from API Manager.
Deleting an instance from API Manager does not delete its referenced asset from other locations,
such as Anypoint Exchange (Exchange) or file system.

You cannot delete an API specification that is currently used in one or more API instances or
versions being managed in API Manager.

To delete API instances from API Manager:

1.  Navigate to **Anypoint Platform** > **API Manager**.

2.  In **API Administration**, click the name of the API instance you want to delete.

3.  Select **Actions** > **Delete API**.

4.  Click **Delete** to confirm.

    Your API instance is now successfully deleted.
