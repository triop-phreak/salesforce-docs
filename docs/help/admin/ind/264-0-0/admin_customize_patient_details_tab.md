---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b964992c62d10285fab3a0ff78ee09a1c996887cdb5907602b370db1a7a3660
title: Customize the Patient Details Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_customize_patient_details_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_customize_patient_details_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c39b8b2951df4b810676f76328ecb9ddf6542e22710eaa5b06d861b3d4e41a2
description: When you use a custom page layout to show Patient details, modify the associated page layout.
products:
  - Health
release: "264"
---
# Customize the Patient Details Tab

When you use a custom page layout to show Patient details, modify the associated page layout.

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
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The Patient Details tab shows records that are associated with the account record. If you prefer to show the contact record on the tab, change the settings for HcFeatureDriver in the Custom Metadata Types in Health Cloud Settings.

When you change the default settings or if you use a custom page layout, you must also modify the associated page layout. For example, to modify the Account layout, follow these steps.

1. From the object management settings for accounts, go to Page Layouts.
2. Click **Patient Layout**.
3. Click **Custom Console Components**.
4. In the Primary Tab Components section, add this information to the Left Sidebar section.
    
     
    | Field | Value |
    | --- | --- |
    | Style | Stack |
    | Width px | 350 |
    | Autosize Components | Selected |
    | Type | Visualforce page |
    | Component | PatientProfile\_Page |
    | Height % | 100 |
5. Save your changes.