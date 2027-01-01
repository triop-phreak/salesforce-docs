---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b6f98d3c1b2bee099669c11bb1f37c12bf9125873543734ab5b13c34116a488
title: Assign a New Page to the Command Center for Service V2 Navigation Option
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_ccfsv2_assign_new_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_ccfsv2_assign_new_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 293da8b1f53b0dd9df67d3d7a0edfc221c386aaa3014d325a5a523bab8deb39e
description: Assign a custom Command Center page to be shown when users open the Command Center for Service V2 navigation option. Activate the page for the appropriate org, app, profiles, or groups, and give the profiles access to the navigation item.
products:
  - Service Cloud
release: "264"
---
# Assign a New Page to the Command Center for Service V2 Navigation Option

Assign a custom Command Center page to be shown when users open the Command Center for Service V2 navigation option. Activate the page for the appropriate org, app, profiles, or groups, and give the profiles access to the navigation item.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Command Center for Service V2 is available only in orgs that use Enhanced Omni-Channel.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32850e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32850e62 ">To customize Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32850e62 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32850e62 ">To access Command Center for Service V2:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32850e62 ">
              <p>Command Center for Service</p>
              <p style="margin-bottom:0;">Access Command Center for Service
                V2</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Lightning App Builder in the Quick Find box, then select **Lightning App Builder**.
2. Create a new page of type Command Center or clone the Command Center for Service V2 template.
3. Click **Activate**, then select an activation scope, such as **Org Default, App Default, or App, Record Type,** and **Profile**. Save your changes.
    
    - **App:** Assign the Lightning App Builder page to the Service Console application (or another app of your choice).
    - **Public Group or Profile:** Map page visibility to the specific Public Group or Profile containing your target supervisors.
4. From Setup, enter Profiles in the Quick Find box, then select **Profiles**, and open the profile that needs access to Command Center for Service V2.
5. In the profile's Object Settings, find Command Center for Service V2 and set its visibility to Default On.
6. From Setup, in the Quick Find box, enter App Manager, and then select **App Manager**. For the Lightning app where you want to see the Command Center for Service, click the dropdown arrow and select Edit.
7. Select **Navigation Items.**
8. Move Command Center for Service V2 from the available items list to the selected items list.
9. Click **Save**.