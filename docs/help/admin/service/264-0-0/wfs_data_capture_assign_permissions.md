---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eecacea929d48e6fc61c21a513a990cd91a5c0e4ab9d26236b8b5b455860e590
title: Assign Data Capture Permissions to Mobile Workers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_data_capture_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7e49cefba7cf992142cbb768cb762428800a767f2cf3ff217f41c1ce5b58329
description: Give mobile workers access to Data Capture flows in the Field Service mobile app. Create a permission set that adds the Data Capture permissions, and then assign it to your mobile workers.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Assign Data Capture Permissions to Mobile Workers

Give mobile workers access to Data Capture flows in the Field Service mobile app. Create a permission set that adds the Data Capture permissions, and then assign it to your mobile workers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in orgs where Field Service and Discovery Framework are enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12177e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12177e83 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12177e83 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Your mobile workers need the Lightning SDK for Field Service Mobile permission to access the mobile app. See [Move to Lightning Data Service for Field Service Mobile](https://help.salesforce.com/s/articleView?id=service.mfs_lightning_data_service.htm&type=5&language=en_US).

Mobile workers are assigned to a mobile worker permission set. To use Data Capture, create an additional permission set for the Data Capture permissions. For regulatory inspections, this permission set also needs access to the assessment and regulatory objects. See [Set Up Regulatory Compliance and Automated Violations](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_regulatory_compliance_setup.htm&release=264.0.0&type=5 "Create the regulatory codes your inspections check against, define the compliance statuses that represent a failure, and associate codes with questions. Inspections then generate Regulatory Code Violation records automatically.").

1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
2. Create a permission set without assigning a license.
3. Add object permissions to the permission set.
    
    To launch and submit forms, mobile workers need Read access to the Assessment Question and Assessment Question Version objects, and Create access to the Assessment and Assessment Question Response objects.
4. Authorize mobile workers to prime subflows for offline work.
    1. From System, select **System Permissions**.
    2. Under System, select **View Setup and Configuration**.
    3. Save your changes.
5. Authorize mobile workers to run flows.
    1. From Apps, select **App Permissions**.
    2. Find and select the **Run Flows** permission.
    3. Save your changes.
6. Click **Manage Assignments**, and assign the permission set to your mobile workers.