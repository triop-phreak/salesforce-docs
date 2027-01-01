---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ccec640cc840a606d0252f03b5a19732c5128f67d2465e9fc2c80d5f47f7941
title: Create Multiple Maintenance Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_create_multiple_maintenance_schedules.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_create_multiple_maintenance_schedules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35ae8db642a1c8e8edfd5f5174d452698f642d034d381ac2053992ad2a1bfcf2
description: To keep assets in tip-top shape, you often need multiple maintenance schedules running at different frequencies.
products:
  - Field Service
release: "264"
---
# Create Multiple Maintenance Schedules

To keep assets in tip-top shape, you often need multiple maintenance schedules running at different frequencies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

For example, a building maintenance company performs minor maintenance on an air conditioning system every three months and a major service, which includes the three monthly service tasks, once a year. With enhanced preventative maintenance, the service manager sets up the minor maintenance on its three-month schedule and the major service yearly. Field service then generates three quarterly service calls for minor maintenance followed by one annual service call for the major service.

Similarly, a pool maintenance company cleans a pool monthly and applies a chemical treatment every three months. With enhanced preventative maintenance, the pool service manager sets up schedules for both activities. Field service then generates monthly pool cleaning jobs and every three months adds the chemical treatment task.

Multiple maintenance schedules are defined using maintenance work rules. These rules can be defined:

- On maintenance plans to define schedules for all of the plan’s maintenance assets that don’t have maintenance work rules.
- On maintenance assets.

To add maintenance work rules, open a maintenance plan or, from Related Lists, one of its maintenance assets. In the maintenance plan or asset, open the Maintenance Work Rule related list and click New to create a maintenance work rule item.

![Create a maintenance work rule](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_create_mwr.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Don’t use the New button on the Work Order and Work Order Line Item related lists or list views on Maintenance Work Rules. This button creates work order and work order line item records, but it doesn’t link the maintenance work rules to the work order and work order line item record. It doesn't establish a link because the MaintenanceWorkRule field on Work Order and Work Order Line Item is read-only. This field can’t be updated with the API.