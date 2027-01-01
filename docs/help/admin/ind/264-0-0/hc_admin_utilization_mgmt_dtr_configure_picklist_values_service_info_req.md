---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff02709f21fd7b76536b50e3c90f457d72bfdd301a72f9a9806db578d4ba9524
title: Configure Picklist Values for Service Information Request Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_dtr_configure_picklist_values_service_info_req.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_dtr_configure_picklist_values_service_info_req.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c2109a988b9d9be0abd4f32138bf023ca29297bc821f44306b4cfac249e0521
description: Configure the picklist values for the Context Type, Source Type, and Usage Type fields in the Service Information Request object. The context type indicates the source from which the DTR request was initiated, such as a Coverage Requirement Discovery request. The source type specifies the system that captured the DTR request. Finally, the usage type indicates whether the service information request is a CRD or DTR request.
products:
  - Health
release: "264"
---
# Configure Picklist Values for Service Information Request Fields

Configure the picklist values for the Context Type, Source Type, and Usage Type fields in the Service Information Request object. The context type indicates the source from which the DTR request was initiated, such as a Coverage Requirement Discovery request. The source type specifies the system that captured the DTR request. Finally, the usage type indicates whether the service information request is a CRD or DTR request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23604e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23604e68 ">To use Documentation Templates and Rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23604e68 ">Health Cloud Utilization Management permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23604e68 ">To access Service Information Request:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23604e68 ">Hls Clinical Decision Support permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23604e68 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23604e68 ">Customize
              Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager.
2. Find and select **Service Information Request**, and then click **Fields & Relationships**.
3. Click **Context Type**.
4. In the Context Type Picklist Values related list, click **New**.
5. Add crdlaunch and slaunch as picklist values.
6. Save your work.
7. Click **Back to Service Information Request Fields**.
8. Click **Source Type**.
9. In the Source Type Picklist Values related list, click **New**.
10. Add the picklist values for the source type as per your business needs, by following FHIR specifications.
    
    For example, if a payer system captured the request, enter payer-sourced as a picklist value.
11. Save your work.
12. Click **Back to Service Information Request Fields**.
13. Click **Usage Type**.
14. In the Usage Type Picklist Values related list, click **New**.
15. Add DTR as a picklist value.
16. Save your work.