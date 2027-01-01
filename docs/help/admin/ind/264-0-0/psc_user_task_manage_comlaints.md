---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 629924ad4cdf38fd6795c97a50c14dd679f86f1459d9aee87c2d8ea0cb0b6345
title: Manage Complaints in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_user_task_manage_comlaints.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_user_task_manage_comlaints.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f96d5881cb3a157c3f89dac128c4d7223ab66919feb28030d26bc020e6731c1
description: Review public complaints related to inspections and assessments, see their supporting documents, and schedule a visit to investigate the concern.
products:
  - Public Sector
release: "264"
---
# Manage Complaints in Public Sector

Review public complaints related to inspections and assessments, see their supporting documents, and schedule a visit to investigate the concern.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81725e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81725e63 ">To work with public complaints related to inspections and assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81725e63 ">Public Sector Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81725e63 ">To create visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81725e63 ">Industries Visit OR Public Sector Access OR Public Sector Field Access</td>

          </tr>
        </tbody>
      </table>

When a constituent reports a concern in the community, record information about the concern in a public complaint record. To streamline the process of collecting the information, set up a public complaint guided intake flow.

The public complaint record includes the details of the reported issue and any supporting documents or images. Depending on your configuration, the complaint record can also include related regulatory code violations and violation enforcement actions. Schedule a visit from the complaint record so that an inspector can investigate the concern.

1. From the App Launcher, find and select **Public Complaint**.
2. From a list view, select a complaint.
3. To view the attachments for the complaint, from the Files related list, select a file.
4. If your admin has configured it, check related information such as visits, regulatory code violations, and violation enforcement actions from a single tab in the complaint record.
5. If necessary, create a visit: Click the action menu for Visits and select **New**.
6. Select the appropriate Status for the complaint.

#### See Also

- [Document an Incident by Using the Complaint Intake Guided Flow](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_document_incident.htm&type=5&language=en_US)