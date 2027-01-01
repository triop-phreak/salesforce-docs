---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee0ce32736e7a1d1cd9a2c55e39e32ed83d6273e719056db1220b7ac7afedea0
title: Troubleshoot Guided Experience for Workforce Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d759219969ccc300767ff982f846569347af06e9116d423b0a6730da47fe0cbd
description: Fix common Guided Experience problems on Workforce Scheduling visits, such as a visit that opens its Details and Related tabs instead of Job Home, or a card that is empty. Each entry names who can check and fix the problem. Admins check setup, and you can pass the mobile worker steps on to the mobile worker.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Troubleshoot Guided Experience for Workforce Scheduling

Fix common Guided Experience problems on Workforce Scheduling visits, such as a visit that opens its Details and Related tabs instead of Job Home, or a card that is empty. Each entry names who can check and fix the problem. Admins check setup, and you can pass the mobile worker steps on to the mobile worker.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

- **[The New Automation Window Doesn't List Guided Experience Flow Types](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5)**  
    Guided Experience flow types appear only when Performance Priming is on. Make sure that Performance Priming is turned on.
- **[Guided Experience Permissions Aren't Available to Select](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5)**  
    If Guided Experience permissions aren't available to select in a permission set, follow these steps.
- **[A Visit Opens Its Details Instead of Job Home](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5)**  
    If a visit opens its Details and Related tabs instead of Job Home, check these items in order.
- **[The Sync Screen Doesn't List Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5)**  
    If Guided Experience doesn't appear on the Sync screen, try these troubleshooting recommendations.
- **[A Card Is Empty or Shows an Option to Try Again](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5)**  
    If a card is empty or shows an option to try again, check that these items are true.
- **[The Related List of Attachments Card Is Empty](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5)**  
    If the Related List of Attachments card is empty, check that the card's record has files and that the mobile worker can read them. Files aren't available offline, so check the card on a network connection.
- **[You Can't Complete the Data Capture Form Card](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5)**  
    If a mobile worker can't complete a Data Capture Form card, check that these items are true.
- **[The Data Capture Form List Card Is Empty](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5)**  
    If the Data Capture Form List card is empty, check that the visit has Form records, that the card's Source Record is the visit, and that the mobile worker can read the Form fields Name, Parent Record, and Action Definition and has access to the Form records.
- **[The Contact Card Is Empty](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5)**  
    If the Contact card is empty, try this guidance for troubleshooting.
- **[Visit Details Are Missing Offline](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5)**  
    If visit details are missing when the device is offline, try this troubleshooting guidance.
- **[The Default Overview Appears Instead of Your Overview](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5)**  
    If the default Overview appears instead of your custom overview, check that the overview flow is active and is selected in the orchestration's Job Overview setting.
- **[Changes Don't Appear on the Device](https://help.salesforce.com/s/articleView?id=service.wfs_gx_troubleshoot.htm&release=264.0.0&type=5)**  
    If recent changes don't appear on a device, test on a new visit. New versions reach the device at the next sync. A job that has started keeps the version that it started with.

## The New Automation Window Doesn't List Guided Experience Flow Types

Guided Experience flow types appear only when Performance Priming is on. Make sure that Performance Priming is turned on.

See [Set Up Performance Priming in the Field Service Mobile App for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_set_up_performance_priming.htm&release=264.0.0&type=5 "Make visits and associated records available to mobile workers while offline, so technicians can complete and update work at remote sites without a connection.").

## Guided Experience Permissions Aren't Available to Select

If Guided Experience permissions aren't available to select in a permission set, follow these steps.

If Give users access to run Guided Experience orchestrations isn't listed in a permission set, check that the permission set's license is Field Service Mobile. Access Orchestration Objects and Run Flows go in a separate permission set whose License is **\--None--**.

If you still can't select the Guided Experience permissions, contact Salesforce Customer Support.

## A Visit Opens Its Details Instead of Job Home

If a visit opens its Details and Related tabs instead of Job Home, check these items in order.

1. The mobile worker tapped the visit on the Schedule tab. A link to a visit record opens the record, not the guided experience.
2. Performance Priming is turned on in Mobile Configuration, and the mobile worker has the Performance Priming for Field Service Mobile permission.
3. The mobile worker has the Field Service Mobile user license, the Workforce Scheduling permission set license, and the Workforce Scheduling permission sets. See [Give Mobile Workers Access to the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_worker_access.htm&release=264.0.0&type=5 "Assign Workforce Scheduling and Field Service Mobile licenses and permissions so workers can view work, get scheduled, and log in.").
4. The mobile worker has the Guided Experience permissions. See the Give Mobile Workers Guided Experience Permissions section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").
5. The mobile worker has Read access to GX Flow Definition on Service Appointment and Assigned Resource, and has a service resource record that's linked to their user, with Read access to it. The mobile worker is the visit's visitor.
6. The orchestration and all of its flows are active, and GX Flow Definition is set on the visit's service appointment or on the mobile worker's assigned resource.
7. The mobile worker logged out and logged back in so that the assignment syncs to the device.

## The Sync Screen Doesn't List Guided Experience

If Guided Experience doesn't appear on the Sync screen, try these troubleshooting recommendations.

Check that Performance Priming is turned on in Mobile Configuration, and that the mobile worker has the Performance Priming for Field Service Mobile permission and the Guided Experience permissions. See the Give Mobile Workers Guided Experience Permissions section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").

Make sure that mobile workers are using the latest version of the Field Service mobile app. Ask them to log out and log back in, and then wait for the app to finish syncing.

## A Card Is Empty or Shows an Option to Try Again

If a card is empty or shows an option to try again, check that these items are true.

- The card's data retrieval flow is active, its output variable is marked Available for output, and the card's Source Record uses that variable.
- For a visit, the data retrieval flow gets the visit that's related to the service appointment. See [Get Visit and Business License Data in a Data Retrieval Flow](https://help.salesforce.com/s/articleView?id=service.wfs_gx_get_visit_business_license_data.htm&release=264.0.0&type=5 "Extend a data retrieval flow to get more of a visit's records, such as the visit's account and contact, so that cards can show them. Then make sure each record is available offline.").
- The mobile worker can read the visit and the records that the cards and forms use. If your org uses a private or read-only sharing model, appointment sharing gives the mobile worker access to the records for the visits that they're assigned to. See [Use Status Categories to Share Appointments with Assigned Resources](https://help.salesforce.com/s/articleView?id=service.wfs_use_status_categories_share_appointments.htm&release=264.0.0&type=5 "Use status categories to give service resources access to the appointments that they're assigned to — directly or using the Salesforce calendar.").
- Offline, your Performance Priming briefcases include the records. See the Make Visit Data Available Offline for Guided Experience section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").

## The Related List of Attachments Card Is Empty

If the Related List of Attachments card is empty, check that the card's record has files and that the mobile worker can read them. Files aren't available offline, so check the card on a network connection.

## You Can't Complete the Data Capture Form Card

If a mobile worker can't complete a Data Capture Form card, check that these items are true.

- The Data Capture flow is active.
- The mobile worker has the Data Capture permissions and access to the objects that the flow uses. See [Assign Data Capture Permissions to Mobile Workers](https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_assign_permissions.htm&release=264.0.0&type=5 "Give mobile workers access to Data Capture flows in the Field Service mobile app. Create a permission set that adds the Data Capture permissions, and then assign it to your mobile workers.").
- The mobile worker can read the visit and the records that the form uses.
- The mobile worker has the Manage Flow permission. See the Give Mobile Workers Guided Experience Permissions section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").

## The Data Capture Form List Card Is Empty

If the Data Capture Form List card is empty, check that the visit has Form records, that the card's Source Record is the visit, and that the mobile worker can read the Form fields Name, Parent Record, and Action Definition and has access to the Form records.

See [Associate Data Capture Forms with Visits](https://help.salesforce.com/s/articleView?id=service.wfs_df_forms_with_visit.htm&release=264.0.0&type=5 "Associate Data Capture forms with a visit so that they appear in a Data Capture Form List card in a guided experience and in the visit's Forms related list. Add the Forms related list to the Visit page layout, and then create a form that links the visit to your Data Capture flow.").

## The Contact Card Is Empty

If the Contact card is empty, try this guidance for troubleshooting.

Check that the mobile worker has Read access to Contact and to the Email, Name, Phone, Title, and Mobile fields. See [Give Mobile Workers Access to the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_worker_access.htm&release=264.0.0&type=5 "Assign Workforce Scheduling and Field Service Mobile licenses and permissions so workers can view work, get scheduled, and log in.").

Guided Experience priming doesn't include Contact card data, so ask mobile workers to check the card on a network connection.

## Visit Details Are Missing Offline

If visit details are missing when the device is offline, try this troubleshooting guidance.

Check that Performance Priming is turned on in Mobile Configuration, and that your Performance Priming briefcases include the visit's records. See the Make Visit Data Available Offline for Guided Experience section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").

Ask mobile workers to open the visit on a network connection.

## The Default Overview Appears Instead of Your Overview

If the default Overview appears instead of your custom overview, check that the overview flow is active and is selected in the orchestration's Job Overview setting.

## Changes Don't Appear on the Device

If recent changes don't appear on a device, test on a new visit. New versions reach the device at the next sync. A job that has started keeps the version that it started with.

#### See Also

- [Test Your Guided Experience on a Visit](https://help.salesforce.com/s/articleView?id=service.wfs_gx_test_visit.htm&release=264.0.0&type=5 "Test a guided experience for Workforce Scheduling on a mobile device as the mobile worker, so that you find permission, offline, and sync problems before you roll it out.")
- [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.")
- [Understand Schedule Tab Details for Visits and Interactions in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_config_schedule_list_overview.htm&release=264.0.0&type=5 "Review information about the Schedule tab and compact layout before you set it up. This layout option lets your mobile workers see visit and interaction fields on the Schedule tab. Workers can scan a mixed day of field visits and on-site appointments and see who they’re meeting, where, and what kind of work before they open a record.")