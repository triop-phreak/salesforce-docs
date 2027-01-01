---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d078843bd221668d2fbeed82cc96eb701ce4a767d01c16f3321d36697d38df73
title: Review Default Settings for Accounts and Contacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/field_service_customer_default.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.field_service_customer_default.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 401a13f30a49183ac3d83e7cd64655ef4b98cf3d90a8be98f1b52cab3bf2a825
description: Start your field service implementation by understanding the default, out-of-the-box logic that drives customers, accounts, and contacts.
products:
  - Field Service
release: "264"
---
# Review Default Settings for Accounts and Contacts

Start your field service implementation by understanding the default, out-of-the-box logic that drives customers, accounts, and contacts.

Manage the who and where for your assets with accounts and contacts on your team to deliver the right service every time.

 
| Deployment Step | Description of Step (Object/Perms/Config) |
| --- | --- |
| Clone Account page layout for Field Service | Creates a new page layout specifically for the Account object. |
| Update Account page layout | Modifies the newly cloned Account page layout to include relevant Field Service fields/components. |
| Set Account Lightning record page as default | Assigns the specific Account Lightning Record Page as the default view for the Field Service Console application. |
| Clone/Update Contact and Location layouts | Creates and modifies specific layouts for Contact and Location objects. |
| Create 'Work Orders with Accounts' report | Creates a custom Report Type to join Work Order and Account data. |

Configuration Actions Taken:

- Clone Account, Contact, and Location page layouts for Field Service.
- Update the cloned layouts to include relevant fields and components.
- Set Lightning record pages for Account, Contact, and Location as the default for the Field Service Console App.
- Create "Work Orders with Accounts" report and report type.