---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72e7f2bed10687957983893a0ab46d63df23746be0bc6a437bfc66f0140174d3
title: Create a System Record for Industries Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_a_system_record_for_industries_ordermanagement_235785.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_system_record_for_industries_ordermanagement_235785.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fae941154487177817f964e242b350df62e577e6decfe3f9504f562cf87c35b6
description: When setting up an integration adapter, use the System record to hold the API URL for the system that Order Management is integrating with.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a System Record for Industries Order Management

When setting up an integration adapter, use the **System** record to hold the API URL for the system that Order Management is integrating with.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

**System** is different from **System Interface**. Whereas system points to the main URL for the system that you're integrating with (such as `https://big-telephone-company.com`), the system interface points to a particular endpoint (such as `/activation`). See [Create a System Interface for Integration](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_system_interface_for_integration_235842.htm&release=264.0.0&type=5 "The System Interface defines the endpoint for an API URL that points to an external system. For example, /activate or /reserve. When you create a callout, you point to the system interface.")

1. Click the App Launcher:
    
    ![Lightning App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. Start typing systems, then click **Systems** in the list of results.
    
    ![The search results with the search term "systems" highlighted, and the search result "systems" highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_system_app.png)
3. On the **Systems** page, click **New** to create a system record.
4. Give the system a unique name, and fill in the API URL of the external system that you want to call.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    At this point, you don't need to enter a specific endpoint. For example, if a given system allows you to reach an `/activate` endpoint, you don't enter it here. You do that in the **System Interface** record.
    
    The final callout combines the URL you put here with the endpoint that you enter in the **System Interface** record. For example, if you enter https://externalsystem.com here, and /activate in the **System Interface** record, the callout is: https://externalsystem.com/activate
5. Click **Save**.

The System record is created. When you create a system interface, you can associate it with this record.

[Create a System Interface for Integration](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_system_interface_for_integration_235842.htm&release=264.0.0&type=5 "The System Interface defines the endpoint for an API URL that points to an external system. For example, /activate or /reserve. When you create a callout, you point to the system interface.")