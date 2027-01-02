---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5464f6c102d8d0caf2c5fad67528521736620ee2f863ad798da2aff7728b4036
title: Create Service Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/build-custom-apps/usecase11/uc11-create-service-resources.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-create-service-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd721e9e05fbdd6304b6cecb622ff23d70ed2f98d8bbd2cde174a0ffc9cdd663
products:
  - Scheduler
---

# Create Service Resources

Create service resources—individual users who can attend customer appointments—so that you can assign appointments to users. You can create a dummy resource, such as DummyResource1, Agent1, or Agent2 that users can schedule appointments with, and then create actual resources to whom these appointments can be assigned later.

For more information on setting up service resources, see [Set Up Service Resources in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_service_resources.htm&type=5).

1.  From the App Launcher, find and open the Salesforce Scheduler Setup app.

2.  On the Service Resources tab, click **New**.

3.  Select a user and enter a resource name—typically, the user's name.

4.  To enable assigning the resource to appointments, activate the resource.

5.  For resource type, select **Technician**.

6.  Save your changes.


After a service resource is created, assign the resource to a service territory, and then add skills of the resource.

