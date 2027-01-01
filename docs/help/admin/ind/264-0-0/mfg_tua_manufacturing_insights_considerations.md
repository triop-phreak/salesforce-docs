---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44d410bba432391cadba49a0b72f63790ff73f066c5758ec71116a3845d4faa7
title: Considerations and Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_tua_manufacturing_insights_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_tua_manufacturing_insights_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89f42ba2ab735588f1971e92931f0c7a2b0925fe6143d0b6b479ed9018950562
description: Before setting up the app, ensure your organization meets these requirements.
products:
  - Manufacturing
release: "264"
---
# Considerations and Requirements

Before setting up the app, ensure your organization meets these requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              with Manufacturing and Data 360 enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

## License and Org Requirements

- The user must have the Manufacturing Cloud and Einstein for Manufacturing Add-On licenses.
- Sales Agreements must be enabled in the Manufacturing Cloud.
- Data 360 must be fully provisioned and configured.
- [Install Customer 360 Data Model](https://help.salesforce.com/s/articleView?id=analytics.tua_create_c360_sdm.htm&type=5&language=en_US)
- Verify that your Data 360 connection to your local org is active.

## User Permissions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119235e109">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119235e109 ">To enable sales agreements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119235e109 ">Sales Agreements PSL</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119235e109 ">To set up the app, run pre-checks, and manage data refreshes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119235e109 ">Tableau Next AND Data Cloud</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119235e109 ">To view and interact with the dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119235e109 ">Sales Agreements PSL AND Tableau Next</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note The Tableau Next Consumer license is provided out-of-the-box (OOTB) for users who only need to view assets. The Tableau Next Admin license is required for users who need to edit or create new assets. For more information, see [Tableau Next Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5&language=en_US)

## Limitations

The app requires active data sync between Data 360 and the Manufacturing objects.

For more information on Tableau Next specific limitations and considerations, see [Tableau Next Considerations, Guidelines, and Limits](https://help.salesforce.com/s/articleView?id=analytics.tua_limits_and_guidelines.htm&type=5&language=en_US)