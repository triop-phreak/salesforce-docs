---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68db73a46541896308bf162eaf305dc5f30cb3cfa14652ed0c089d0b47f6ce45
title: Assign Permission Sets for Home Health Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_manage_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_manage_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 734d3b1d6b8c08946f7b4c4aaaf387ef44a439abbe496fc0018821ec395a12c1
description: Home Health offers standard permission sets that you can assign to your users according to their roles.
products:
  - Health
release: "264"
---
# Assign Permission Sets for Home Health Users

Home Health offers standard permission sets that you can assign to your users according to their roles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d132870e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132870e63 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132870e63 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Here’s the list of permission sets that your users need to use different parts of Home Health.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note You must create the Field Service Admin Permissions, Field Service Call Center Rep Permissions, and Field Service Resource Permissions from the Field Service Settings page in the Field Service Admin app before you can see them in the Permission Sets page in Setup.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132870e103">User Persona</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132870e106">Permission Sets Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d132870e103 ">Scheduler</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d132870e106 ">
              <ul>
                <li>Field Service Call Center Rep Permissions</li>

                <li>Field Service Dispatcher Permissions</li>

                <li>Health Cloud Utilization Management (Optional)</li>

                <li>Health Cloud Foundation</li>

                <li>Manage Home Health</li>

                <li>OmniStudio User (If you see two OmniStudio User permission sets, assign both
                  to users)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d132870e103 ">Field worker with access to clinical data (Clinician)</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d132870e106 ">
              <ul>
                <li>Context Service Runtime</li>

                <li>Einstein Field Service User</li>

                <li>Field Service Resource Permissions</li>

                <li>FieldServiceMobileStandardPermSet (Optional) </li>

                <li>Home Health Clinician</li>

                <li>Home Health Clinician Field Access</li>

                <li>OmniStudio User (If you see two OmniStudio User permission sets, assign both
                  to users) (Optional)</li>

                <li>Prompt Template User</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d132870e103 ">Field worker without access to clinical data (Caregiver)</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d132870e106 ">
              <ul>
                <li>Context Service Runtime</li>

                <li>Einstein Field Service User</li>

                <li>Field Service Resource Permissions</li>

                <li>FieldServiceMobileStandardPermSet (Optional) </li>

                <li>Home Health Caregiver</li>

                <li>Home Health Caregiver Field Access</li>

                <li>OmniStudio User (If you see two OmniStudio User permission sets, assign both
                  to users) (Optional)</li>

                <li>Prompt Template User</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d132870e103 ">Care Coordinator</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d132870e106 "><a name="hc_admin_home_health_manage_permission_sets__ul_up3_mbg_zdc"><!-- --></a>
              <ul id="hc_admin_home_health_manage_permission_sets__ul_up3_mbg_zdc">
                <li>Care Plans Access</li>

                <li>Context Service Runtime</li>

                <li>Data Cloud User</li>

                <li>DocGen Designer</li>

                <li>DocGen Runtime User</li>

                <li>DocGen User</li>

                <li>Health Cloud Foundation</li>

                <li>Health Cloud Utilization Management (Optional)</li>

                <li>Home Health Assistive Agent</li>

                <li>Home Health Quote</li>

                <li>Home Health Quote Field Access</li>

                <li>OmniStudio User (If you see two OmniStudio User permission sets, assign both
                  to users)</li>

                <li>Prompt Template User</li>

                <li>Service Cloud User</li>

                <li>Salesforce Voice</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d132870e103 ">Patient</td>

            <td data-label="Permission Sets Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d132870e106 ">
              <ul>
                <li>Home Health Patient</li>

                <li>Home Health Patient Field Access</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and select **Permission Sets**.
2. Select one of the permission sets mentioned in the table.
3. Click **Manage Assignments**.
4. Click **Add Assignments**.
5. Select the users that you want to assign the permission set to and click **Next**.
6. Review the assignment summary and click **Assign** if everything looks good to you.
7. Click **Done**.

Repeat these steps for all the permission sets you must assign to your users.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)

Tip If you want to make changes to any of these permission sets, we recommend cloning them, making the changes in the clones, and using those clones instead. However, if you prefer to use the OOTB versions of these permission sets, you don’t have to clone them.