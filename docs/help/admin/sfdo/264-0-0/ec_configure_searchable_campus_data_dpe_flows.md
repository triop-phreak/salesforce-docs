---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13c316dc91d8b9581535b50c95ae664211a6e222ceea4fe62b89a819ef1e26c3
title: Clone and Customize Flows to Run the Maintain Searchable Campus Data Data Processing Engine Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_configure_searchable_campus_data_dpe_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_searchable_campus_data_dpe_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac3e79a896ce7e3a81f744b5e5809ae28f7d1268a9ddf60a2f4b92642a3cde64
description: "To run the Maintain Searchable Campus Data Data Processing Engine job, configure the EDU Admissions: Populate Educational Institution Searchable Profile flow or the EDU Admissions: Schedule Populate Educational Institution Searchable Profile Job flow."
products:
  - Education
release: "264"
---
# Clone and Customize Flows to Run the Maintain Searchable Campus Data Data Processing Engine Job

To run the Maintain Searchable Campus Data Data Processing Engine job, configure the EDU Admissions: Populate Educational Institution Searchable Profile flow or the EDU Admissions: Schedule Populate Educational Institution Searchable Profile Job flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Unlimited</strong>, <strong class="uicontrol">Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10905e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10905e74 ">To configure flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10905e74 ">
              <ul>
                <li>Education Cloud Full Access</li>

                <li>Manage Flow</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. To run the Data Processing Engine job manually, clone and customize the EDU Admissions: Populate Educational Institution Searchable Profile flow.
    1. From Setup, in the Quick Find box, enter Flows and then select **Flows**.
    2. Click **EDU Admissions: Populate Educational Institution Searchable Profile**.
    3. Click **Save As New Flow**.
    4. Enter a label, API name, and an optional description.
    5. Save and activate your flow.
2. Optionally, to run the Data Processing Engine job on a schedule, clone and customize the EDU Admissions: Schedule Populate Educational Institution Searchable Profile Job flow.
    1. From Setup, in the Quick Find box, enter Flows and then select **Flows**.
    2. Click **EDU Admissions: Schedule Populate Educational Institution Searchable Profile Job**.
    3. Click **Save As New Flow**.
    4. Enter a label, API name, and an optional description.
    5. Save your edits.
    6. Click **Start** and then click **Edit** to specify the frequency for running the flow.
        
        By default, the flow runs daily at 12:00 AM in your org’s local time zone.
    7. Delete the original Populate Educational Institution Searchable Profile subflow element.
    8. Create a subflow element that references your cloned flow.
    9. Save and activate your flow.