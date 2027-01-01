---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc92ad52003a68e805ece36a823bd2bf99b210e382e1af2ee46cf0731de0c34b
title: Create an Auto Task with the Create an Auto Task with the XOMAutoTaskInvokeIntegrationProcedure Implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_an_auto_task_with_the_create_an_auto_task_with_thexomautotaskinvokeintegrationprocedure_implementation_236416.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_an_auto_task_with_the_create_an_auto_task_with_thexomautotaskinvokeintegrationprocedure_implementation_236416.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d2f9dc8ed81e7454326717b9f55666f3065e0319f5badd1dc5df480f5b4c9e3
description: You can create an orchestration item definition that's configured to invoke an integration procedure (IP). Create an auto task definition using the XOMAutoTaskInvokeIntegrationProcedure implementation, and enter the IP name in the parameters.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an Auto Task with the Create an Auto Task with the XOMAutoTaskInvokeIntegrationProcedure Implementation

You can create an orchestration item definition that's configured to invoke an integration procedure (IP). Create an auto task definition using the XOMAutoTaskInvokeIntegrationProcedure implementation, and enter the IP name in the parameters.

1. Open the orchestration plan definition that you want to contain the auto task definition.
2. Click the **Related** tab, then in the **Orchestration Item Definition** row, click **New**.
    
    ![The Orchestration Plan Definition screen with the New button highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_new_orch_item_def.png)
3. Click **Auto Task**, then click **Next**.
4. In the **Orchestration Item Definition** field, enter a descriptive name for the auto task. For example, Update Phone Number.
5. In the Item Implementation field, enter the name that you gave the implementation when you created it.
6. In the **Auto Task Parameters** field, enter the integration procedure type, followed by an underscore and the integration procedure subtype. These values are found on the relevant Integration Procedure window.
    
    For example, if the integration procedure type is IPTYPE and the integration procedure subtype is IPSUBTYPE, then put IPTYPE\_IPSUBTYPE in the field, using the following syntax:
    
    ```
    {
    "procedureName" : "IPTYPE_IPSUBTYPE"
    }
    ```
    
    ![The Item Implementation and Auto Task Parameters fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_autotask_ip_int.png)
7. Save your work.

The auto task definition is configured to send information to the IP that you've entered.