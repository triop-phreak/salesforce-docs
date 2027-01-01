---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6adb630a13d92785e01fb0399e27ecd142c0b001eb031efb860885aa299d47d4
title: Guide Mobile Workers Through a Visit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_guide_mobile_workers.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_guide_mobile_workers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08b4c917c01c1eb6e00348a2c19d41291e2705dd9b2f47246067cd00e966e41c
description: When a mobile worker taps a visit that has a guided experience, Job Home opens with the visit's details, an optional overview, and the steps of the job. See what an inspector does at each stage of a fire safety inspection, and what happens to their responses after the device syncs.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Guide Mobile Workers Through a Visit

When a mobile worker taps a visit that has a guided experience, Job Home opens with the visit's details, an optional overview, and the steps of the job. See what an inspector does at each stage of a fire safety inspection, and what happens to their responses after the device syncs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

## Open the Visit

To start the guided experience, the mobile worker taps the visit on the Schedule tab. Job Home opens if the visit's service appointment has a guided experience. Without one, the visit opens its Details and Related tabs. Job Home shows what the inspection requires, including a Pre-Work Brief when it's set up.

This example shows the Job Home that an inspector sees for a fire safety inspection of a licensed business.

To manage the job, the mobile worker uses these tools and sections:

1. **Agentforce:** Tap to open a conversation to ask questions or complete actions if Agentforce is turned on.
2. **Escape Hatch:** Tap to leave the guided experience and see the standard record details. Mobile workers can always leave a guided experience. You can't hide this option.
3. **Job Title:** Shows the visit title and scheduled time.
4. **Pre-Work Brief:** Summarizes the upcoming work.
5. **Overview:** Opens the cards that the job's overview flow shows, such as Business Overview and Inspection Site. To give inspectors an Overview with the cards you choose, create a custom overview flow and select it in the orchestration's Job Overview setting.
6. **Job Steps:** Shows the timeline of steps for the inspection: Review License and History, Check In, Sprinkler System, and so on.

![Job Home in the Field Service mobile app, showing Agentforce, the escape hatch, the job title, a Pre-Work Brief, Overview, and job steps.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_gx_mobile_overview.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note Pre-Work Brief requires additional licensing and isn't available to all customers. The Pre-Work Brief template is available for Licensing, Permitting, and Inspections use cases only, with Business License as the assumed visit parent. See Field Service Mobile App Limitations for Workforce Scheduling.

A link that opens a visit record directly opens the record, not the guided experience. Deep links that set the login URL for the Field Service mobile app work differently. See Log In Faster to the Field Service Mobile App with Deep Links.

## Review Before the Visit

Before leaving for the site, the mobile worker opens the Review License and History step. In this example, files aren't available offline, so they review the prior reports with a network connection. To work through the job without a network connection, the visit and the records that the job shows must be available offline.

The Review License and History step shows:

- The business details.
- Prior inspection reports, which are files attached to the business.
- The inspection site, with a button that opens directions in the inspector's maps app.

## Check In

On site, the mobile worker opens the Check In step and confirms the person in charge. The card shows the contact's details, and the worker taps Confirm to complete it.

The mobile worker changes the visit's status to In Progress from the visit's actions menu on the Schedule tab.

## Perform the Inspection

In this example, the On-Site Inspection stage has three steps: Sprinkler System, Alarm and Detection, and Portable Extinguishers. The mobile worker completes them in any order, depending on the layout of the building.

Each step shows a Data Capture Form card for its inspection checklist. The inspector taps the card's button to open the form. Opening a form marks it as in progress.

Each checklist question is associated with the regulatory codes that it checks against. The mobile worker sees the applicable codes while answering, selects the codes that apply, and sets a compliance status for each question, such as Compliant, Not Compliant, or Not Applicable. For example, in the Portable Extinguishers checklist, the worker answers, Is each portable extinguisher's pressure gauge in the operable range?

The checklist cards are required, so the mobile worker can't complete a step until the step's form is submitted. After the inspector completes a step, it's read-only.

## Record Findings and Wrap Up

In the Record Findings step for this example, the mobile worker records the findings and, when items are noncompliant, completes the optional corrective actions form in the same stage. The job then goes to Wrap Up. In the Acknowledgment step, the mobile worker records the name of the person in charge who acknowledges the inspection.

To finish, the inspector changes the visit's status to Completed from the visit's actions menu on the Schedule tab.

## After the Visit

Submitted checklist responses are first saved in an assessment staged data record. When the device syncs and the responses are valid, Salesforce creates the final assessment and assessment question response records.

Each question whose response has a violating compliance status generates a Regulatory Code Violation record for the associated regulatory code. Violations are created after the device syncs and the responses are processed. In this example, notices of violation are issued in the back office.

To check the results of an inspection, see [Verify Data Capture Results After a Guided Experience Syncs](https://help.salesforce.com/s/articleView?id=service.wfs_gx_verify_data_capture_results.htm&release=264.0.0&type=5 "After an inspector's device syncs for a guided experience in Workforce Scheduling, check that the inspector's Data Capture responses were processed into assessment records and that the right regulatory code violations were created. Fix any responses that didn't process.").

#### See Also

- [Understand Schedule Tab Details for Visits and Interactions in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_config_schedule_list_overview.htm&release=264.0.0&type=5 "Review information about the Schedule tab and compact layout before you set it up. This layout option lets your mobile workers see visit and interaction fields on the Schedule tab. Workers can scan a mixed day of field visits and on-site appointments and see who they’re meeting, where, and what kind of work before they open a record.")
- [Guided Experience Selection for Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_selection.htm&release=264.0.0&type=5 "When a mobile worker taps a visit, the Field Service mobile app opens the guided experience that's named in the GX Flow Definition field. The mobile worker's assigned resource takes precedence over the visit's service appointment.")
- [Field Service Mobile App Limitations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_app_limitations.htm&release=264.0.0&type=5 "Review constraints for barcode scanning, inventory, knowledge, appointments, and work orders in the Field Service mobile app.")
- [Log In to the Field Service Mobile App with Deep Links](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_deep_links.htm&release=264.0.0&type=5 "Use a deep link so contractors open the Field Service mobile app with the login URL already set.")