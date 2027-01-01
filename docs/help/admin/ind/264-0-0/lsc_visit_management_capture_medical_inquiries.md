---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c27092c0848cc0b0bb4c5acf7ccf21704a651f40ce473fa6cbafc7c5149f93e7
title: Capture Medical Inquiries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_capture_medical_inquiries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_capture_medical_inquiries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9400b5bfeac3fe7cc6d0f83b103072f8c8034b18f213391b341f0f4d5b529bb
description: Configure medical inquiries so field reps can capture and submit unsolicited, off-label questions or requests for medical information during a visit.
products:
  - Life Sciences
release: "264"
---
# Capture Medical Inquiries

Configure medical inquiries so field reps can capture and submit unsolicited, off-label questions or requests for medical information during a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d60069e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60069e71 ">Modify objects, page layouts, and Lightning record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60069e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From **Setup**, in **Object Manager**, select **Person Account** or **Account**.
2. Select **Page Layouts** or **Lightning Record Pages** and edit the layout assigned to your field users.
3. Drag the **Inquiry** action into the **Salesforce Mobile and Lightning Experience Actions** section.

In the mobile app, the feature is available from the **Floating Action Button**. In the desktop site, it's available from the **Actions Menu** on the Visit Engagement page or Visit Record page.