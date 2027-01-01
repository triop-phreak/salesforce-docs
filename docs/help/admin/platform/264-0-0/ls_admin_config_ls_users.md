---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea6a1da64bc715f9e3192956649592b98e7c8a22513816d477a39ce0245e1611
title: Assign Permissions to Schedule Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_admin_config_ls_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_admin_config_ls_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e99502e6f55d80bf541fc786633bec8ccd28f4fdaa4d2f7a6f016e4738469dc
description: Assign users the appropriate user permissions and object access to schedule appointments using the Salesforce Scheduler flows.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Assign Permissions to Schedule Appointments

Assign users the appropriate user permissions and object access to schedule appointments using the Salesforce Scheduler flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. In Setup, in the Quick Find box, enter Profiles, then select Profiles.
2. Click **Edit** next to the profile that you want to assign permissions to.
3. Under General User Permissions, select these permissions. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d54769e80-option">User Permission</th>

            <th style="vertical-align:bottom;text-align:left;" id="d54769e80-desc">Purpose</th>
          </tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d54769e80-option" id="d54769e93">Run Flows</th>

            <td style="vertical-align:top;" headers="d54769e80-desc d54769e93">To run appointment flows.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d54769e80-option" id="d54769e102">
              <ul>
                <li>Access Activities</li>

                <li>Edit Events</li>

              </ul>

            </th>

            <td style="vertical-align:top;" headers="d54769e80-desc d54769e102">To write and update events on Salesforce calendar.<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Applicable only when the Event
                    Management setting is enabled.</div>
                </div>
              </div>
            </td>

          </tr>
        </tbody></table>
4. Under Standard Object Permissions, define appropriate access levels for these objects.
    
    | Object | Permissions |
    | --- | --- |
    | Appointment Topic Time Slots | Read |
    | Accounts | Read |
    | Contacts | Read |
    | Operating Hours | Read |
    | Service Appointments | Read, Create, Edit |
    | Service Resources | Read |
    | Service Territories | Read |
    | Work Types | Read |
    | Work Type Groups | Read |
5. Save your changes.
    
    If you see a permission change confirmation, click **Save**.