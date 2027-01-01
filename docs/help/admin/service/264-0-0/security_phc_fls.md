---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6f60b45dd9ebf0f29f4641d317021a02fdee95d3260f9a0358d341698b03b0b
title: View the Object Access and Field-Level Security Report for Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/security_phc_fls.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.security_phc_fls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d60c6b9235c28063c4133e44dccd9868063831c7c312194bdbf0852c53aeddfe
description: Object permissions specify the access that users have to standard and custom objects. It is important to monitor this information for portal user profiles to ensure that portal users have access to only the appropriate objects and fields. The Object Access and Field-Level Security report—one of the portal health check reports—allows you to do just that.
products:
  - Service Cloud
release: "264"
---
# View the Object Access and Field-Level Security Report for Portal Users

Object permissions specify the access that users have to standard and custom objects. It is important to monitor this information for portal user profiles to ensure that portal users have access to only the appropriate objects and fields. The Object Access and Field-Level Security report—one of the portal health check reports—allows you to do just that.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20972e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20972e54 ">
              <span id="security_phc_fls__ToRunPHC"><a name="security_phc_fls__ToRunPHC"><!-- --></a>To view portal health check reports:</span>

            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20972e54 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Manage Users</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All
                Data</p>
            </td>

          </tr>
        </tbody>
      </table>

The Object Access and Field-Level Security report shows how many portal profiles can access each standard and custom object in your organization. For each object, it also lists the number of portal users with access, the object access level, and the fields that are visible to those users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note The Object Access and Field-Level Security report doesn't show permissions granted through permission sets.

To view this report:

1. From Setup, enter Portal Health Check in the Quick Find box, then select **Portal Health Check**.
2. Click **Object Access and Field-Level Security**.
3. From the report page, click an object name.

On the object detail page, you can:

- View a profile detail page by clicking the profile name.
- View a profile's field-level security detail page by clicking **visible fields**.
- Return to the high-level object access and field-level security report by clicking **Object Access and Field-Level Security**.

From both report pages, you can:

- Show a filtered list of items by selecting a predefined view from the drop-down list.
- Return to the list of reports by clicking **Back to list: Portal Health Check Reports**.