---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 906fb64f55befb488166fb488f4d6876bea1be4d98e87cb95cd56e0df8ac17b7
title: Configure an Application Record Type for Grantmaking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_config_appl_recd_type_grantmaking.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_config_appl_recd_type_grantmaking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14f67a67d9c0bf2dd8a014931bb0efd11504d955554fd7eb882a19e07f729482
description: To use the Individual Application object, you're required to assign individual application usage to Grantmaking. Failure to assign this usage results in errors. This configuration also enables Grantmaking-specific fields and layouts.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Configure an Application Record Type for Grantmaking

To use the Individual Application object, you're required to assign individual application usage to Grantmaking. Failure to assign this usage results in errors. This configuration also enables Grantmaking-specific fields and layouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1380e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1380e70 ">To create or change record types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1380e70 ">Customize Application system permission</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/images/icon_note.png)

Note Individual Application won't receive future platform enhancements. To receive future application enhancements, adopt the Nonprofit Cloud and Industries standard of the Application Form and related objects. For more information, go to [Turn on Track Applications](https://help.salesforce.com/s/articleView?id=ind.grmk_turn_on_track_applications.htm&release=264.0.0&type=5 "Track applications from intake through decision by using Application Form, Application Form Evaluation, and related objects. Application Form is the standard for applications across Nonprofit Cloud and Industries.").

1. Create a Grantmaking record type for individual applications.
    1. From Setup, in Object Manager, select **Individual Application.**
    2. Select **Record Types**.
    3. Create a new record type.
    4. For Existing Record Type, select **Master**.
    5. Enter a record type label, and then press Tab to populate the record type name. For example, enter Grantmaking.
        
        Make note of the Record Type Label. You’ll need it later in this task.
    6. Make the record type active and available to the appropriate profiles and page layouts.
    7. Save your changes.
2. Depending on your product, use one of these instructions.
    - In Public Sector Solutions, from Setup, in the Quick Find box, enter Usage Based Pricing, and then select **Usage Based Pricing**.
    - In Nonprofit Cloud, from Setup, in the Quick Find box, enter Application RecordType Config, and then select **Application RecordType Config**.
3. Click **New Application RecordType Config**.
4. In Label, enter a name for the record.
5. For Application Usage Type, select **Grantmaking**.
6. For Object Name, select **Individual Application**.
7. For Record Type Name, enter the label of your individual application Grantmaking record type.
8. Save your changes.

#### See Also

- [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&type=5&language=en_US)
- [Add Grantmaking Components and Fields to the Individual Application Page Layout](https://help.salesforce.com/s/articleView?id=ind.grmk_add_grantmaking_to_application_layout.htm&type=5&language=en_US)