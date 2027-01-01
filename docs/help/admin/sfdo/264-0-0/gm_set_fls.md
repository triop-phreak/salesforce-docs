---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd808cb3a03c4f87ccd8981b8f4a93e465d952402ced98dfe031a65171c11fcb
title: Set Field-Level Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_set_fls.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_set_fls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcb1c461afaf98577a5563e850bbd284aafa55b331bb4a2356def9b8942e3c0c
description: Configure field-level security for grantmakers.
products:
  - Nonprofit
release: "264"
---
# Set Field-Level Security

Configure field-level security for grantmakers.

- **[Give Grantmakers Access to Multiple Application Forms](https://help.salesforce.com/s/articleView?id=sfdo.gm_set_fls.htm&release=264.0.0&type=5)**  
    Grantmakers require access to the Application Form field if you want to use multiple application forms.

## Give Grantmakers Access to Multiple Application Forms

Grantmakers require access to the Application Form field if you want to use multiple application forms.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/images/icon_note.png)

Note If you don't see the Application Form field, make sure you have [set up multiple applications](https://help.salesforce.com/s/articleview?id=sfdo.gm_set_multi_apps.htm) first.

### Funding Program Permissions

Object Permissions

 
| Permission Name | Enabled |
| --- | --- |
| Read | √ |
| Create |   |
| Edit | √ |
| Delete |   |

Field Permissions

   
| Field Label | Field Name | Read Access | Edit Access |
| --- | --- | --- | --- |
| Application Form | ApplicationForm\_\_c | √ | √ |