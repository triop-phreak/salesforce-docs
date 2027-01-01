---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b57b1f771e46f90e5b6613c1c8e11da0a105e5e4a16516391ef0d7076d20f8bc
title: Ways to Access Discovery Framework-Based Data Capture Forms on the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_df_data_capture_access_forms.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_df_data_capture_access_forms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af168ab357e0a3782a10db91d1ced47e4e04c1eed4f1337c7cd02a76ca20822f
description: After you build your forms through Discovery Framework Data Capture flows in Flow Builder, mobile workers can access the forms on the Field Service mobile app.
products:
  - Field Service
release: "264"
---
# Ways to Access Discovery Framework-Based Data Capture Forms on the Field Service Mobile App

After you build your forms through Discovery Framework Data Capture flows in Flow Builder, mobile workers can access the forms on the Field Service mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Field Service, Discovery Framework, Discovery Framework Import or Export, and Discovery Framework Data Capture Flow are enabled</td></tr></tbody></table>

## Access Forms Directly from the Forms Tab

Your mobile workers can access the forms directly from the Forms tab on Work Order Overview.

![Forms tab on work order](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_df_data_capture_form_tab.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

For the Forms tab to appear on Work Order Overview, the related list must be on the work order.

## Access Forms from the Related List

Your mobile workers can access the forms from the related list on a work order, work order line item, or service appointment.

![Forms tab on service appointment related list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_df_data_capture_related_list.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

For Forms to appear as related records in a work order, work order line item, or a service appointment record, you must add the Form junction object to the record page layouts.

After mobile workers submit forms on the Field Service mobile app, Salesforce creates the assessment and assessment question response records. These records store the responses that are submitted to a form.