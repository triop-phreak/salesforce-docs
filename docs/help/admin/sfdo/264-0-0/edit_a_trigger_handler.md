---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 450d13ab153fb273df694c1cf15271e2f29437e0106b868a9b9d79148dded590
title: Edit a Trigger Handler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/edit_a_trigger_handler.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.edit_a_trigger_handler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31b24d6a4eca2f0661a9174d360e27199d68b9f3380e8bba6caad56541dc0f4a
description: An administrator can edit Trigger Handler records to deactivate them, change their load order, change which users will execute the Apex class, and so on. A common reason to edit a Trigger Handler is to disable it.
products:
  - Education Cloud
release: "264"
---
# Edit a Trigger Handler

An administrator can edit Trigger Handler records to deactivate them, change their load order, change which users will execute the Apex class, and so on. A common reason to edit a Trigger Handler is to disable it.

For more information, read [Disable Table-Driven Trigger Management](https://help.salesforce.com/s/articleview?id=sfdo.eda_disable_trigger_handlers.htm) .

1. Click the **Trigger Handler** Tab.
2. Click the name of the Trigger Handler you want to edit.
3. Click **Edit**.
    
    ![Record edit action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/tdtm-edit-button.png)
    
    You can edit these Trigger Handler details:
    
    ![Trigger Handler edit dialog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/tdtm-npsp-edit-modal.png)
    
    ![Trigger Handler edit dialog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/tdtm-eda-trigger-handler-edit-old.png)
    
    **Trigger Handler Name (1)**—Trigger Handlers provided with EDA use a record ID for the record name. If you create new Trigger Handler records, you can follow your own naming convention.
    
    **Class (2)**—Name of the Apex class this Trigger Handler manages. If the class exists within a managed package you created, include the namespace prefix.
    
    **Object (3)**—Name of the object, that when modified, runs the Apex class. For EDA custom objects, omit the namespace prefix (that is, use Address\_\_c, not hed\_\_Address\_\_c).
    
    **Load Order (4)**—Order in which Apex classes for the same object will run. Uses sequential numbers with two decimal places starting with 0.00.
    
    **Filter Field (5)**—API Name of the field used to filter by. The Filter Field and Filter Value together specify when an Apex class should NOT run. Most field types are supported, including fields on related records (for example, Account.BillingStreet). If you reference an EDA packaged field, omit the namespace prefix (that is, use Citizenship\_\_c, not hed\_\_Citizenship\_\_c).
    
    **User Managed (6)**—Indicates that your org has customized this Trigger Handler and prevents it from reverting to default settings during a package upgrade. Enable User Managed on any packaged Trigger Handlers that you have modified to preserve your changes.
    
    **Usernames to Exclude (7)**—A list of semicolon-separated Salesforce usernames that this Apex class should NOT run for. Leave this field blank to allow the class to run for all users.
    
    **Trigger Action (8)**—Trigger actions that this Apex class runs on. Before Insert, After Update, and so on.
    
    **Active (9)**—Indicates whether the Trigger Handler is active or not.
    
    **Asynchronous (10)**—Allows this Apex class to run asynchronously. Requires that your Apex class supports asynchronous processing. EDA classes are not designed to run asynchronously. Test thoroughly if you enable this option.
    
    **Filter Value (11)**—The value that Filter Field uses to filter by. The Filter Field and Filter Value together specify when an Apex class should NOT run. Text values must be an exact match but are not case sensitive.
    
    **Owned by Namespace (12)**—The namespace identifies the package or class that the Trigger Handler belongs to, allowing you to group like Trigger Handlers together. EDA Trigger Handlers all have the hed namespace. We recommend specifying an Owned by Namespace value for all Trigger Handlers you create so you can easily distinguish them from others' Trigger Handlers.
4. Remember to **Save** your changes.
    
    ![Record Save action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/save-a-record.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_important.png)

Important Be careful when changing EDA Trigger Handler records. They are designed to work in conjunction with each other and changing or disabling them can lead to undesirable results. Always test in a Sandbox environment before changing Trigger Handlers in production!