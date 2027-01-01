---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 718a2e509871726687b552ad03da18ff4fa357715d585b42cacc430fd39aeaf4
title: Set Field-Level Security for License, Permit, and Inspections Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_lpi_analytics_set_field_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_lpi_analytics_set_field_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6b01dacd2e150e68391d4019530b93cb816ca620ea13ba32e4d8eb150f9f885
description: Give the Analytics Cloud Integration User profile access to the fields that license, permit, and inspections analytics use.
products:
  - Public Sector
release: "264"
---
# Set Field-Level Security for License, Permit, and Inspections Analytics

Give the Analytics Cloud Integration User profile access to the fields that license, permit, and inspections analytics use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16343e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16343e63 ">To set field-level security for the Analytics for Licenses, Permits, and Inspections
              app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16343e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in Object Manager, select an object that's used in the Analytics for Licenses, Permits, and Inspections app. For example, select **Business License Application**.
2. Click **Fields & Relationships**.
3. Click the field name and then click **Set Field-Level Security**.
4. For the Analytics Cloud Integration User profile, select **Visible**, and then save your changes.
5. Repeat these steps for:
    
    - Account
    - Business License
    - Business License Application
    - Business Type
    - Case
    - Individual Application
    - Inspection Type
    - Public Complaint
    - Regulatory Authority
    - Regulatory Authorization Type
    - Regulatory Code
    - Regulatory Code Violation
    - Regulatory Transaction Fee
    - Violation Enforcement Action
    - Violation Type
    - Visit
    - User

#### See Also

- [Field-Level Security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US)