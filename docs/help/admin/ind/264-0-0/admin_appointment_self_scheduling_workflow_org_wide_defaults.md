---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 277d9f129d2f3b2851fb084169d4faa02ee1369e284e8b74f8f4a43510c9727f
title: Set Organization-Wide Defaults for Self-Scheduling Workflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_appointment_self_scheduling_workflow_org_wide_defaults.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_appointment_self_scheduling_workflow_org_wide_defaults.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6496f6b439cd1953688e53b023df6b91724ec969c18b20246e8ddf5001bad2e4
description: Set object permissions and control access to your data and records based on user types and profiles.
products:
  - Health
release: "264"
---
# Set Organization-Wide Defaults for Self-Scheduling Workflows

Set object permissions and control access to your data and records based on user types and profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d198030e66">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d198030e66 ">To use self-service appointment scheduling:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d198030e66 ">
              <p>OmniStudio in Lightning Experience Patient</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Appointment Scheduling on Health Cloud </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Sharing Settings, then select **Sharing Settings**.
2. Click **Edit**.
3. In Organization-Wide Defaults, assign and save these permissions.
    
    The default external access must be more restrictive than or equal to the default internal access for each object.
    
    The Omni objects are Omnistudio objects.
    
     
    | Object | Default External Access |
    | --- | --- |
    | Appointment Reason | Public Read Only |
    | Asset | Public Read Only |
    | Asset Type | Public Read Only |
    | Care Provider Facility Specialty | Public Read Only |
    | Care Provider Searchable Field | Public Read Only |
    | Care Specialty | Public Read Only |
    | Coverage Benefit | Public Read Only |
    | Healthcare Practitioner Facility | Public Read/Write |
    | Healthcare Provider | Public Read Only |
    | Omni DataPack | Public Read Only |
    | Omni Data Transformation | Public Read Only |
    | Omni Electronic Signature Template | Public Read Only |
    | Omni Process | Public Read Only |
    | Omni Process Transient Data | Public Read Only |
    | OmniScript Saved Session | Public Read Only |
    | Omni UI Card | Public Read Only |
    | Service Appointment | Public Read/Write |
    | Service Appointment Asset | Public Read/Write |
    | Service Appointment Attendee | Public Read/Write |
    | Service Appointment Group | Public Read/Write |
    | Service Resource | Public Read Only |
    | Service Territory | Public Read Only |
    | Shift | Public Read Only |
    | Work Type | Public Read Only |
    | Work Type Asset Type | Public Read Only |
4. If schedulers use appointment availability data from an external electronic health record (EHR) system, assign and save these permissions.
    
     
    | OBJECT | DEFAULT EXTERNAL ACCESS |
    | --- | --- |
    | Healthcare Provider NPI | Public Read Only |
    | Code Set | Public Read Only |
    | Code Set Bundle | Public Read Only |