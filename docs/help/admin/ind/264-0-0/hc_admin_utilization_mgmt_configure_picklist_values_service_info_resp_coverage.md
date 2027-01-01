---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1383a851626b867246ad917a2186cfc1957f8b3170beef8813af5220fbca1572
title: Configure Picklist Values for Service Information Response Coverage Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_configure_picklist_values_service_info_resp_coverage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_configure_picklist_values_service_info_resp_coverage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49e947cd4f3d5c6c2bfc7d829fdb9ccbcc5ecdc1d6db70141816611ddf1ad0ce
description: Configure the picklist values for the Coverage Indicator, Preapproval Requirement Indicator, and Required Documentation Type fields in the Service Information Response Coverage object. Coverage Indicator specifies if the requested service is covered under the member’s insurance plan. Preapproval Requirement Indicator specifies if pre-authorization is required. Required Documentation Type specifies the type of additional documentation required for coverage to be provided.
products:
  - Health
release: "264"
---
# Configure Picklist Values for Service Information Response Coverage Fields

Configure the picklist values for the Coverage Indicator, Preapproval Requirement Indicator, and Required Documentation Type fields in the Service Information Response Coverage object. Coverage Indicator specifies if the requested service is covered under the member’s insurance plan. Preapproval Requirement Indicator specifies if pre-authorization is required. Required Documentation Type specifies the type of additional documentation required for coverage to be provided.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d251814e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d251814e68 ">To use Clinical Decision Support:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d251814e68 ">Manage Clinical Decision Support </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d251814e68 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d251814e68 ">Customize Application </td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager.
2. Find and select **Service Information Response Coverage**, then click **Fields & Relationships**.
3. Click **Coverage Indicator**.
4. In the Coverage Indicator Picklist Values related list, click **New**.
5. Follow FHIR specifications to add the picklist values for the coverage indicator. For example, add covered to indicate that the service is covered, not-covered to indicate no possibility of coverage, and conditional to indicate that more information is required to determine coverage.
6. Save your work.
7. Click **Back to Service Information Response Coverage Fields**.
8. In the Preapproval Requirement Indicator Picklist Values related list, click **New**.
9. Follow FHIR specifications to add the picklist values for the preapproval requirement indicator. For example, add auth-needed as a picklist value to indicate that pre-authorization is required.
10. Save your work.
11. Click **Back to Service Information Response Coverage Fields**.
12. Click **Required Documentation Type**.
13. In the Required Documentation Type Picklist Values related list, click **New**.
14. Add the picklist values for the required documentation type, following FHIR specifications. For example, add clinical as a picklist value to indicate that clinical details are required.
15. Save your work.

#### See Also

- [_HL7 FHIR:_ CRD Coverage Information Covered Value Set](https://build.fhir.org/ig/HL7/davinci-crd/ValueSet-coverageInfo.html)
- [_HL7 FHIR:_ CRD Coverage Information Additional Documentation Value Set](https://build.fhir.org/ig/HL7/davinci-crd/ValueSet-AdditionalDocumentation.html)