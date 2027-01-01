---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3b5367c6bafc11a17a2765b66a0f7fd96c3d61b9ad2d1ae5ee6c5b3976bfb48
title: Create the XOMAutoTaskCopyAttributes Auto Task
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_the_xomautotaskcopyattributes_auto_task_232215.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_the_xomautotaskcopyattributes_auto_task_232215.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa4dfaba966777edd812c78e06904ac9cab8a0d325cc28ed4180fe3022211d07
description: Create the XOMAutoTaskCopyAttributes auto task, and add it to an orchestration plan definition, to send attribute values to a fulfillment request line.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create the XOMAutoTaskCopyAttributes Auto Task

Create the XOMAutoTaskCopyAttributes auto task, and add it to an orchestration plan definition, to send attribute values to a fulfillment request line.

Before You Begin

Create a DataRaptor bundle that accepts input from, and delivers output the XOMAutoTaskCopyAttribute auto task. See [Configure a DataRaptor Bundle to Work with the XOMAutoTaskCopyAttributes Auto Task](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_a_dataraptor_bundle_to_work_with_the_xomautotaskcopyattributesauto_task_232181.htm&release=264.0.0&type=5 "To pass attribute values to a fulfillment request line, create a DataRaptor bundle that accepts certain input and delivers certain output to the XOMAutoTaskCopyAttributes auto task.")

1. Open the orchestration plan definition that you want to contain the auto task.
2. Click the **Related** tab, then in the **Orchestration Item Definition** row, click **New**.
3. Click **Auto Task**, then click **Next**.
4. In the **Orchestration Item Definition** field, enter a descriptive name for the auto task. For example, Update Phone Number.
5. In the **Auto Task Parameters** field, enter the ID of the DataRaptor that you created earlier, using this format: {"dataRaptorBundleId":"DATARAPTOR ID HERE"}
    
    For example, if the DataRaptor ID is a0h5Y00000SjRigQAF, then enter `{"dataRaptorBundleId":"a0h5Y00000SjRigQAF"}`
    
    ![New Orchestration Item Definition example: Update Phone Number with the Auto Task Parameters populated.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_autotask_parameters.png)
6. Click **Save**.

The auto task is created and configured to work with a DataRaptor to pass attribute values downstream to a fulfillment request line.