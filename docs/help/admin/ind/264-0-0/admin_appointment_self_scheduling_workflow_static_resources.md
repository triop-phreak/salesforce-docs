---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0b5b1a017e9af8a4351519e381e3373940bbb5a34a23a932812d071df99235a
title: Set Up Static Resources for Appointment Reason Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_appointment_self_scheduling_workflow_static_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_appointment_self_scheduling_workflow_static_resources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37365ab836e31e6cad73087eb28a83055c1c559a0c38faad8f77447baeceb8d4
description: Set up static resources to display the images used in Omnistudio Flexcards for appointment reasons. You can only use static resources within your Salesforce org, so you can’t host content here for other apps or websites.
products:
  - Health
release: "264"
---
# Set Up Static Resources for Appointment Reason Records

Set up static resources to display the images used in Omnistudio Flexcards for appointment reasons. You can only use static resources within your Salesforce org, so you can’t host content here for other apps or websites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d151647e66">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151647e66 ">To use self-service appointment scheduling:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151647e66 ">
              <p>OmniStudio in Lightning Experience Patient</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Appointment Scheduling on Health Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Omnistudio in the Quick Find box, then select **OmniStudio Settings**.
2. Verify that **Managed Package Runtime** is disabled.
3. From Setup, enter Static Resources in the Quick Find box, then select **Static Resources**.
4. Click **New**.
5. In the **Name** field, enter a name. For example, AnnualPhysical.
6. Next to **File**, click **Browse** and select the image.
7. Make sure **Cache Control** is set to Public and save your work.
8. To create a resource for each appointment reason record, repeat the previous four steps.
9. From the App Launcher, find and select **Appointment Reasons**.
10. Open the first appointment reason record. Click the dropdown on the record and select **Edit**.
11. Under Appointment Reason, set **Default Image** to the name of the corresponding static resource. For example, /resource/AnnualPhysical.
12. To associate each appointment reason record with an image, repeat the previous two steps.
13. Save your work.