---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7870ff27e8cab822dae86bda037e7501a5a52142b2f0722babcc05dd98c16f2
title: Field Service Object Change Detail Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_object_change_detail_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_object_change_detail_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6374f8c8b005ceeda0b48308bdd55fa2db50853e1f315343c85fa15bc21d38f
description: Field Service object change details represent the details of a change made to one of a service appointment’s tracked fields. Field Service object change details have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.
products:
  - Field Service
release: "264"
---
# Field Service Object Change Detail Fields

Field Service object change details represent the details of a change made to one of a service appointment’s tracked fields. Field Service object change details have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

 
| Field Name | Description |
| --- | --- |
| Field Changed Name | The API name of the field that was changed. |
| Field Changed Value | The updated value of the field that was changed. |
| Field Service Object Change | The parent record associated with the details of the change. The parent record has multiple detail records associated with it. Each record includes the name and the current value of the tracked fields. |

#### See Also

- [Field Service Object Change Fields](https://help.salesforce.com/s/articleView?id=service.fs_object_change_fields.htm&release=264.0.0&type=5 "Field Service object changes represent a change made to one of a service appointment’s tracked fields. Field Service object changes have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.")