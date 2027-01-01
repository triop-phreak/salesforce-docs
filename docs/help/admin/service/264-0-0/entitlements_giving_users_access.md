---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8ae1ffc61121d2290c8ad71689bbf3c2b973d96d907428410a93a7f746552c3
title: Give Users Access to Entitlement Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/entitlements_giving_users_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.entitlements_giving_users_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bc21bc4dd6baaadf7e8e8d833a58786593d61ebf04b9ceea323f1ab264e7d96
description: After you set up entitlement management, make sure that users have the appropriate user permissions, field access, and tab access.
products:
  - Service Cloud
release: "264"
---
# Give Users Access to Entitlement Management

After you set up entitlement management, make sure that users have the appropriate user permissions, field access, and tab access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180025e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e60 ">To create and edit users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e60 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

1. Assign entitlement management permissions to users.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180025e103">Users Who Will</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180025e106">Need These Permissions</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d180025e109">Permissions Are Auto-Enabled on These Standard Profiles
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Set up entitlement management, including milestones, entitlement processes,
                  and entitlement templates</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">“Manage Entitlements”</td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">System Administrator</td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Provide entitlement management to an experience</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">
                  <p>“Customize Application”</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">“Create and Set Up
                    Experiences”</p>
                </td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">System Administrator</td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Create or update custom report types that include entitlement
                  management</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">“Manage Custom Report Types”</td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">System Administrator</td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Create and run reports based on entitlement management custom report types </td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">“Create and Customize Reports”</td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">Standard User, Solution Manager, Contract Manager, Marketing User, and
                  System Administrator</td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Create cases with entitlements</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">
                  <p>“Create” on cases</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">“Read” on
                    entitlements</p>
                </td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">Standard User, Solution Manager, Contract Manager, Marketing User, and
                  System Administrator</td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Change a case’s entitlement</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">
                  <p>“Edit” on cases</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">“Read” on
                    entitlements</p>
                </td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">Standard User, Solution Manager, Contract Manager, Marketing User, and
                  System Administrator</td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Create work orders with entitlements</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">
                  <p>“Create” on work orders</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">“Read” on entitlements</p>
                </td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">Standard User, Solution Manager, Contract Manager, Marketing User, and
                  System Administrator</td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Change a work order’s entitlement</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">
                  <p>“Edit” on work orders</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">“Read” on entitlements</p>
                </td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">Standard User, Solution Manager, Contract Manager, Marketing User, and
                  System Administrator</td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Verify or view entitlements</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">“Read” on entitlements</td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">Standard User, Solution Manager, Contract Manager, Marketing User, and
                  System Administrator</td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Create entitlements</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">“Create” on entitlements</td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">
                  <span id="entitlements_giving_users_access__CloneStandard"><a name="entitlements_giving_users_access__CloneStandard"><!-- --></a>None: enable the permission in a permission set or
                    custom profile</span>
                </td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Change entitlements</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">“Edit” on entitlements</td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">
                  <span>None: enable the permission in a permission set or
                    custom profile</span>
                </td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">View entitlement contacts</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">“Read” on entitlement contacts</td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">Standard User, Solution Manager, Contract Manager, Marketing User, and
                  System Administrator</td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Change entitlement contacts</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">
                  <p>“Create” on entitlement
                    contacts</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">“Delete” on entitlement
                    contacts</p>
                </td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">
                  <span id="entitlements_giving_users_access__CloneStandardPlural"><a name="entitlements_giving_users_access__CloneStandardPlural"><!-- --></a>None: enable the permissions in a permission
                    set or custom profile</span>
                </td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Verify or view service contracts</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">“Read” on service contracts</td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">Standard User, Solution Manager, Contract Manager, Marketing User, and
                  System Administrator</td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Create service contracts</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">“Create” on service contracts</td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">
                  <span>None: enable the permission in a permission set or
                    custom profile</span>
                </td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Change service contracts</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">“Edit” on service contracts</td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">
                  <span>None: enable the permission in a permission set or
                    custom profile</span>
                </td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Verify or view contract line items</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">“Read” on contract line items</td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">Standard User, Solution Manager, Contract Manager, Marketing User, and
                  System Administrator</td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Add contract line items to service contracts</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">
                  <p>“Edit” on service
                    contracts</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">“Create” on contract line items and
                    “Read” on products and price books</p>
                </td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">
                  <span>None: enable the permissions in a permission
                    set or custom profile</span>
                </td>

              </tr>
              <tr class="">
                <td data-label="Users Who Will" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e103 ">Change contract line items on service contracts</td>

                <td data-label="Need These Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e106 ">
                  <p>“Edit” on service contracts</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">“Edit”
                    on contract line items and “Read” on products and price
                    books</p>
                </td>

                <td data-label="Permissions Are Auto-Enabled on These Standard Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d180025e109 ">
                  <span>None: enable the permissions in a permission
                    set or custom profile</span>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)
    
    Tip If a standard profile doesn’t include a certain user permission, you can create a permission set and enable the permission in it. Or, clone the standard profile and enable the permission in the custom profile.
2. Set field-level security.
    
    Choose which entitlement management fields users can view and edit. Field-level security settings let you specify users’ access to fields in several areas of the user interfaces:
    
    - Detail and edit pages
    - Related lists
    - List views
    - Reports
    - Search results
    - Email and mail merge templates
    - Experiences
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)
    
    Important To let a user create cases from entitlements or change a case’s assigned entitlement, make the Entitlement Name field on cases editable for their profile.