---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f32bf60ef33ea31272e1f82ed9346109551a1b739065bb37e05993646ff2b888
title: Configure the Enablement Coaching Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_configure_enablement_coaching_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_configure_enablement_coaching_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ed24be37fd3c86e358e482d582ba190b19a18e8936340d27b003e66dba73e64
description: Add the offline assessment component to the Enablement Coaching record page so that coaches and coachees can enter or review evaluations. Configure tabs and fields that support scheduling, development plans, and workflow status.
products:
  - Life Sciences
release: "264"
---
# Configure the Enablement Coaching Record Page

Add the offline assessment component to the Enablement Coaching record page so that coaches and coachees can enter or review evaluations. Configure tabs and fields that support scheduling, development plans, and workflow status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d182996e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182996e66 ">To modify Lightning record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182996e66 "><strong>Customize Application</strong></td>

          </tr>
        </tbody>
      </table>

1. From Setup, select **Object Manager**.
2. In the Quick Find box, find and select **Enablement Coaching**.
3. Select **Lightning Record Pages**, and open the record page.
4. Open the record page and then click **Edit**.
5. Add the Evaluations tab.
    1. Select the Tabs component in the canvas.
    2. In the Tabs component properties, click **Add Tab**. By default, a Details tab is added.
    3. Select the newly added Details tab, and from the Tab Label dropdown, select **Evaluations**.
6. From the Component panel, search for LSCMobileInline\_offlineAssessmentSelectionWrapper. Drag and drop the component in the Evaluations tab.
7. Add the LifeSciStagePathContainer component.
8. Similarly, add the standard Highlights Panel to the Evaluations tab, if needed. Include useful fields such as Event Name, Previous Enablement Record, Planned Start Date Time, Planned End Date Time, and Enablement Plan Comments.
9. To prevent users from bypassing workflow sharing, validation, and response-locking logic, remove Status as an editable field from the page layout.
10. Save your changes and activate the record page.