---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b6870c8b009e6d8b44487a603795cac1e4a243fbd1cfab69e16ec0a772734f9
title: Posting Data to the Application Object using the Post to Object Action (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_posting_data_to_the_application_object_using_the_post_to_object_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_posting_data_to_the_application_object_using_the_post_to_object_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17433e9c2cda8c3d61a5963c295d0f0bfa4639d9f5d794eab489facbf12d576f
description: For the managed package runtime, you can submit an Omniscript directly to the Vlocity Application object using the Post to Object Action Element. The Vlocity Application object enables an in-progress Omniscript to be stored and resumed later. The Omniscript can be resumed by the original user, reviewed, or approved. This can either be a button on a Step or a remote action that runs between Steps. The entire JSON, including attachments, submits.
products:
  - Omnistudio
release: "264"
---
# Posting Data to the Application Object using the Post to Object Action (Managed Package)

For the managed package runtime, you can submit an Omniscript directly to the Vlocity Application object using the Post to Object Action Element. The Vlocity Application object enables an in-progress Omniscript to be stored and resumed later. The Omniscript can be resumed by the original user, reviewed, or approved. This can either be a button on a Step or a remote action that runs between Steps. The entire JSON, including attachments, submits.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

Posting Data to the Application Object is only available in Communities and Salesforce Sites.

When a user submits for the first time, Omniscript:

- Creates an Application record where the name equals the value of the postNameTemplate property and the application reference number generates based on the Auto Number seed and workflow rule. For more information, see [Create an Auto Number Field and Configure a Workflow Rule](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_an_auto_number_field_and_configuring_a_workflow_rule.htm&release=264.0.0&type=5 "For the managed package runtime, create an Auto Number field and Configure a Workflow Rule to populate the field.").
- Populates the **Full JSON** , **Data JSON** , and **Files Map** fields.
- Processes root level files, if any, and adds them as attachments to the application record.
- Sets the Application Status to Submitted.

The application record will not generate with a parent record's Id in the object's primary party Id field. To update the primary party Id field on the application object, place an Omnistudio Data Mapper Post Action after the Post to Object action. The Data Mapper will then have access to the application's Id in the JSON, allowing you to upsert the application record, for more information on upsert, see [Post Salesforce Data from Omniscripts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_post_salesforce_data_from_omniscripts.htm&release=264.0.0&type=5 "For the managed package runtime, create and update sObjects and external objects from an Omniscript using the Omnistudio Data Mapper Post Action. If multiple actions are needed, use an Integration Procedure to host the Data Mapper Post Action and handle the requests.").

To post data to the Vlocity application object:

1. [Submitting an Omniscript to the Vlocity Application Object (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_submitting_an_omniscript_to_the_vlocity_application_object.htm&release=264.0.0&type=5 "For the managed package runtime, to create a Post to Object Action element:")
2. [Creating an Auto Number Field and Configuring a Workflow Rule (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_an_auto_number_field_and_configuring_a_workflow_rule.htm&release=264.0.0&type=5 "For the managed package runtime, create an Auto Number field and Configure a Workflow Rule to populate the field.")
3. [Reviewing or Modifying a Submitted Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_reviewing_or_modifying_a_submitted_omniscript.htm&release=264.0.0&type=5 "For the managed package runtime, to enable a user to review or modify a submitted Omniscript in the Application object, modify the Application page layout to include the Review button and ApplicationDataJSONPage Visualforce section.")

- **[Submitting an Omniscript to the Vlocity Application Object (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_submitting_an_omniscript_to_the_vlocity_application_object.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to create a Post to Object Action element:
- **[Creating an Auto Number Field and Configuring a Workflow Rule (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_an_auto_number_field_and_configuring_a_workflow_rule.htm&release=264.0.0&type=5)**  
    For the managed package runtime, create an Auto Number field and Configure a Workflow Rule to populate the field.
- **[Reviewing or Modifying a Submitted Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_reviewing_or_modifying_a_submitted_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to enable a user to review or modify a submitted Omniscript in the Application object, modify the Application page layout to include the Review button and ApplicationDataJSONPage Visualforce section.