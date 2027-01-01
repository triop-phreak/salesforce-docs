---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b61fc9fd449b53d2d994da30ec72c449347db779ae27fbaaa8a11debbc5df919
title: Customize Derivation Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_derivation_global_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_derivation_global_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0dfc85da7631471ac1af70c2b33b67bfb2a2616df7f000188a47c074e9396460
description: Use derivations to map the fields on standard objects to fields required for scheduling, including the Address and Service Territory (where), start and end times (when), Scheduling Policy (how), and Work Type (what).
products:
  - Field Service
release: "264"
---
# Customize Derivation Settings

Use derivations to map the fields on standard objects to fields required for scheduling, including the Address and Service Territory (where), start and end times (when), Scheduling Policy (how), and Work Type (what).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

Choose any object and map fields from the record where the action is used so that the values are automatically derived to the Work Order and Service Appointment created through that action. Set default values from the object to the global action interface and override the values.

Derivations apply to all field service scheduling actions of Appointment Booking, Get Candidates, and Emergency Dispatch. Field mapping isn’t required, but mapping all fields helps ensure that the appointment is scheduled properly.

1. From the App Launcher, find and open the **Field Service Admin** app, and then click the **Field Service Settings** tab.You can only map to the fields listed on the Field Service Settings tab. Use process automation to set additional fields.
2. Select **Global Actions** | **Appointment Booking**.
3. From the dropdown, select an object and click **Add Object**. After you select the object, you can select fields from the source object to map to the service appointment fields listed on the Field Service Settings tab.