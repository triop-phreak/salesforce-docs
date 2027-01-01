---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8282141ab91f63897d22f4257bbbdf86eb67572ba86a58a9be8a53ad87cd428
title: Verify Video Visit Self-Service Licenses and Permissions for Admins
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_virtual_care_admin_video_visit_self_service_licenses_and_permissions_for_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_virtual_care_admin_video_visit_self_service_licenses_and_permissions_for_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0897c292d59bd23a17056f5c14f2864eef84b4a231337d1ccf19616ac26ec376
description: Video Visit Self-Service requires that admins are assigned Omnistudio and Health Cloud Community or Health Cloud Community Plus licenses and specific Health Cloud and Patient Appointment Scheduling permissions.
products:
  - Health
release: "264"
---
# Verify Video Visit Self-Service Licenses and Permissions for Admins

Video Visit Self-Service requires that admins are assigned Omnistudio and Health Cloud Community or Health Cloud Community Plus licenses and specific Health Cloud and Patient Appointment Scheduling permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the
                Customer Community or Customer Community Plus user license</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d142780e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142780e66 "> To view company information:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142780e66 ">View Setup and Configuration administrative permission in the user's profile</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d142780e66 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d142780e66 ">Assign Permission Sets administrative permission in the user's profile</td>

          </tr>
        </tbody>
      </table>

Verify that you have the necessary licenses and permissions required to set up Video Visit Self-Service.

1. From Setup, in the Quick Find box, enter Company Information, and then select **Company Information**.
2. Confirm that the admin user has these permission set licenses:
    1. Health Cloud for Experience Cloud Sites
    2. Health Cloud Platform
    3. Health Cloud Provider Network Management
    4. HealthCloud For Community
    5. Omnistudio Admin
    6. Omnistudio User
    7. Salesforce Scheduler
3. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
4. Confirm that the admin user has these permission sets:
    1. Health Cloud Appointment Management
    2. Health Cloud Appointment Self-Service
    3. Health Cloud Foundation
    4. Health Cloud Video Calls
    5. Health Cloud Video Calls for Experience Cloud
    6. Omnistudio Admin