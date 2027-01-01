---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe879e36deb0769ad7e9fd777c701cba72a04c0990df567f99b0c0dde3c44774
title: Configure Integration Procedures for Clinical Decision Support Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_configure_integration_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_configure_integration_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3e81e0ed159ff3151b5f22024365aa9fe47259a2465a3cecfd4cd9621d5b8e5
description: To implement automated workflows for managing different types of clinical decision support (CDS) services, clone and configure the prebuilt integration procedures for each CDS hook.
products:
  - Health
release: "264"
---
# Configure Integration Procedures for Clinical Decision Support Services

To implement automated workflows for managing different types of clinical decision support (CDS) services, clone and configure the prebuilt integration procedures for each CDS hook.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60633e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60633e68 ">To create, update, and delete integration procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60633e68 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **OmniStudio Integration Procedures**.
2. Find and select HlsClinicalDecisionSupportProcessOrderEcho.
3. Select the version that you want to copy.
4. Click **Create Version**.
5. Enter a name for the integration procedure. Retain the type as HlsClinicalDecisionSupport.
6. Optionally, enter a description for the integration procedure.
7. Save your changes.
8. Click **Activate Version**.
9. Repeat these steps for HlsClinicalDecisionSupportProcessAppointmentBook, HlsClinicalDecisionSupportProcessOrderDispatch, and HlsClinicalDecisionSupportProcessPatientEncounter integration procedures.

#### See Also

- [_HL7:_ CDS Hooks Library](https://cds-hooks.hl7.org/hooks/)