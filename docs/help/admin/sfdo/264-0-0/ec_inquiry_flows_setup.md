---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79f857bd5641d5ef66f6ec39194ae25dc55fdca41a4b3c300e94a52623313a23
title: Set Up Inquiry Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_inquiry_flows_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_inquiry_flows_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a9a435b2444836ffaedc9ba7a1c670c4762d396437749ce69746d7285166c92
description: Configure the Education Cloud inquiry management flows.
products:
  - Education
release: "264"
---
# Set Up Inquiry Flows

Configure the Education Cloud inquiry management flows.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To set up inquiry flows: | Education Cloud Full Access |

Because some inquiries are relatively general and some require more personalized attention, inquiry management screen flows cover a variety of scenarios.

- The EDU Cloud: Inquiry: Sign Up for Information flow processes a student or prospect's request to receive regular updates and communications from your institution. Use the data collected in this flow to enroll a prospect in a Marketing Cloud journey, using Marketing Cloud Connect.
- The EDU Cloud: Inquiry: Connect With Us flow connects prospects and students with your staff by creating a contact request record.
- The EDU Cloud: Inquiry: Submit an Inquiry Form flow creates a case record and associates it with an educational info request when a student completes the form.

These subflows help consolidate the processes related to the screen flows.

- EDU Admissions: Process Person Account
- EDU Cloud: Inquiry: Academic Interest Processing

## Clone and Configure Inquiry Subflows

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Find and select **EDU Admissions: Process Person Account**.
3. Click **Save as New Flow**.
4. Enter a name and API name for the new flow.
5. Click **Show Advanced**.
6. In How to Run the Flow, select **System Context Without Sharing–Access All Data**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note Updating sharing to System Context Without Sharing–Access All Data is required to make the flows function for guest users. However, make this update only if it aligns with your institution's security model.
7. Save and activate the flow.
8. Similarly, clone and configure the EDU Cloud: Inquiry: Academic Interest Processing subflow.

## Clone and Configure the Inquiry Screen Flows

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Select **EDU Cloud: Inquiry: Connect With Us**.
3. Click **Save as New Flow**.
4. Enter a name and API name for the flow.
5. Click **Show Advanced**.
6. In How to Run the Flow, select **System Context Without Sharing–Access All Data**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note To make the flows function for guest users, you must update sharing to System Context Without Sharing–Access All Data. However, make this update only if it aligns to your institution's security model. See [Change the Flow Run Context](https://help.salesforce.com/s/articleview?id=platform.flow_distribute_system_mode.htm&type=5).
7. Save your changes.
8. Add a subflow element after the original EDU Admissions: Process Person Account subflow element.
9. Select your cloned version of the EDU Admissions: Process Person Account subflow.
10. Enter a label and API name.
11. Update the variables to match the original version.
    
    1. Turn on incomingPersonAccount to include the input value, and enter personAccountInfo.
    2. Select **Manually assign variables**.
    3. Enter {!personAccountInfo} as the incomingPersonAccount output value.
    4. Enter {!isNewPersonAccount} as the isNewPersonAccount output value.
12. Delete the original EDU Admissions: Process Person Account subflow element.
13. Similarly, replace the EDU Cloud: Inquiry: Academic Interest Processing subflow and update these variables.
    
    1. Enter academicInterestTemplate as the academicInterestTemplate input value.
    2. Enter personAccountInfo as the incomingPersonAccount input value.
    3. Enter isNewPersonAccount as the isNewPersonAccount input value.
    4. Enter selectedLearningProgramIds as the selectedLearningProgramIds input value.
14. Save and activate the flow.
15. Similarly, repeat the process for the EDU Cloud: Inquiry: Sign Up for Information and EDU Cloud: Inquiry: Submit an Inquiry Form flows.