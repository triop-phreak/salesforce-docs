---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63c0513f805c65f8833b88051055dc155f8dc10d9ddc9fe01b37bc37c79afa19
title: Set Up Electronic Visit Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_visit_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_visit_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30a793071a9e746ee0790c187601e01e26f5dc07044bc7481197540675ee6318
description: Help your care resources and schedulers to verify visits automatically or manually and save the visit start and end details accurately.
products:
  - Health
release: "264"
---
# Set Up Electronic Visit Verification

Help your care resources and schedulers to verify visits automatically or manually and save the visit start and end details accurately.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

Home Health provides two flows to support Electronic Visit Verification (EVV):

- Verify Home Visit Electronically: A record-triggered flow that begins the electronic verification when the status of a visit changes to In Progress or Completed. It captures the care resource details and includes a subflow named Update Verified Home Visit Details.
- Update Verified Home Visit Details: A subflow to the Verify Home Visit Electronically flow. This flow identifies whether the verification is manual or automatic, and captures the relevant visit information–date, time, and location of the visit start or end. The flow saves the verification details in the appropriate care service visit record.

Let’s see how these flows are used in automatic and manual verification.

## Automatic Verification of Visits

When a care resource arrives at or departs from the patient’s location, the Field Service Mobile app sends a notification prompting your care resource to change the status to In Progress or Completed, respectively. The care resource gives a confirmation, which triggers the Verify Home Visit Electronically flow along with the Update Verified Home Visit Details subflow. The flows verify the visit automatically and capture the relevant visit details.

## Manual Verification of Visits

When a care resource arrives at or departs from the patient’s location but is unable to use the app for verification due to technical constraints, they call the home health agency for help. The scheduler or agent uses the action buttons to manually verify the visit, which triggers the Update Verified Home Visit Details flow. The flow captures the relevant visit details.

For a seamless electronic visit verification, you must first configure a few settings.

- **[Configure Field Service Mobile Settings for Electronic Visit Verification](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_mobile_settings.htm&release=264.0.0&type=5)**  
    Streamline, optimize, and standardize the electronic visit verification process by customizing the settings of the Field Service Mobile app. Use these customizations to accommodate the unique business needs of your home health agency while helping your care resources in the field to automatically verify their visits.
- **[Clone and Activate the Verify Home Visit Electronically Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_clone_visit_verification_flow.htm&release=264.0.0&type=5)**  
    Automate and streamline the electronic visit verification process by setting up the Verify Home Visit Electronically record-triggered flow. Simply clone the default flow and activate it.

#### See Also

- [_Salesforce Help_: Manage Electronic Verification of Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_visit_verification.htm&type=5&language=en_US)