---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d52b20e7a629af66fe576f1587138faff90eef560db85c5566d962817657109
title: Discovery Framework-Based Data Capture with Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_df_data_capture_discovery_framework_data_capture.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_df_data_capture_discovery_framework_data_capture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cebb11664aa0f0cdc7d002723ea23d01489a78505bda77a6fe486fc8cb19f28a
description: With Assessment Questions and the Discovery Framework Data Capture Flow process type in Flow Builder, build dynamic and responsive forms to efficiently collect data from customers. Your mobile workers can use these forms on the Field Service mobile app, even in areas with poor or no internet connectivity.
products:
  - Field Service
release: "264"
---
# Discovery Framework-Based Data Capture with Field Service Mobile App

With Assessment Questions and the Discovery Framework Data Capture Flow process type in Flow Builder, build dynamic and responsive forms to efficiently collect data from customers. Your mobile workers can use these forms on the Field Service mobile app, even in areas with poor or no internet connectivity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Field Service, Discovery Framework, Discovery Framework Import or Export, and Discovery Framework Data Capture Flow are enabled</td></tr></tbody></table>

Mobile workers can access forms directly from the Forms tab on Work Order Overview. They can also access the forms from the related list on a service appointment, work order, and a work order line item record. With Discovery Framework, you can maintain a clear audit trail by reusing and versioning questions across multiple forms.

![Set Up Discovery Framework-Based Data Capture with Field Service Mobile App](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_df_data_capture_end_to_end_setup_flow.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_important.png)

Important

The Discovery Framework-Based Data Capture with Field Service Mobile App feature isn't available for non-Industries clouds. Only Industries clouds can create and access the assessment questions in the Discovery Framework. Make sure that you have the appropriate permissions and licenses to create and use these assessment questions. See [Discovery Framework Editions and Permissions](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&language=en_US).

- **[Set Up Discovery Framework-Based Data Capture with Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_df_data_capture_setup_discovery_framework.htm&release=264.0.0&type=5)**  
    Build data capture forms by using assessment questions from Discovery Framework and Flow Builder. Associate these forms with work orders, work order line items, or service appointments to help your mobile workers collect data during field visits by using the Field Service mobile app.
- **[Discovery Framework Data Capture Flow Question Types](https://help.salesforce.com/s/articleView?id=service.mfs_df_data_capture_question_types.htm&release=264.0.0&type=5)**  
    Discovery Framework-Based Data Capture forms supports only specific data types in the questions that you create. The data type that you select when you create an assessment question maps to a standard flow screen component.
- **[Considerations for Discovery Framework-Based Data Capture with Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_df_data_capture_considerations.htm&release=264.0.0&type=5)**  
    You must consider certain points when you work with the Discovery Framework-based data capture forms.
- **[Ways to Access Discovery Framework-Based Data Capture Forms on the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_df_data_capture_access_forms.htm&release=264.0.0&type=5)**  
    After you build your forms through Discovery Framework Data Capture flows in Flow Builder, mobile workers can access the forms on the Field Service mobile app.
- **[Assessment Staged Data Records](https://help.salesforce.com/s/articleView?id=service.mfs_df_data_capture_assmt_staged_data_record.htm&release=264.0.0&type=5)**  
    Verify and correct errors in form responses by using the assessment staged data record.