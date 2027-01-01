---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e45a3f9cdc14c1118cb00e51fd2c61c7a44cd895e6d952dcc6a2a5b62686cf7
title: Configure Picklist Values for Service Information Request Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_configure_picklist_values_service_info_req.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_configure_picklist_values_service_info_req.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e88171dcc93153b2db6e0932a068dd3adb19cf0bed26a71fb1a2a7cbfdf9ad3e
description: Configure the picklist values for the Service Type and Source Type fields in the Service Information Request object. Service Type represents the type of FHIR-specified service that’s requested in the incoming coverage requirement discovery request. Source Type specifies the type of system that captured the request.
products:
  - Health
release: "264"
---
# Configure Picklist Values for Service Information Request Fields

Configure the picklist values for the Service Type and Source Type fields in the Service Information Request object. Service Type represents the type of FHIR-specified service that’s requested in the incoming coverage requirement discovery request. Source Type specifies the type of system that captured the request.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80809e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80809e68 ">To use Clinical Decision Support:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80809e68 ">Manage Clinical Decision Support </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80809e68 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80809e68 ">Customize Application </td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager.
2. Find and select **Service Information Request**, then click **Fields & Relationships**.
3. Click **Service Type**.
4. In the Service Type Picklist Values related list, click **New**.
5. Add the FHIR-specified CDS hooks as the picklist values. For example, appointment-book, order-echo, order-sign, order-dispatch, encounter-start, and encounter-discharge.
6. Save your work.
7. Click **Back to Service Information Request Fields**.
8. Click **Source Type**.
9. In the Source Type Picklist Values related list, click **New**.
10. Follow FHIR specifications to add the picklist values for the source type as per your business needs. For example, if a payer system captured the request, add payer-sourced as a picklist value, following FHIR standards.
11. Save your work.

#### See Also

- [_CDS Hooks:_ HL7 CDS Hooks](https://cds-hooks.hl7.org/)