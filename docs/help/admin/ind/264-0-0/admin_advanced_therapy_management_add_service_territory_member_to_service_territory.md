---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb2333d44d855b74007c986fad3759d363719c2cdcb7b0d915aae8e945013928
title: Add a Service Territory Member To a Service Territory Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_add_service_territory_member_to_service_territory.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_add_service_territory_member_to_service_territory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3989b8a7e29a4d6751130bd93df729f5223170fc2ede1a7ec1daed83e3e095f
description: Configure records for service territory members assigned to a service territory. In Advanced Therapy Management, work procedure steps like apheresis are performed by medical staff at a particular hospital. To represent the medical staff, configure service territory members who are service resources assigned to a work type at a service territory.
products:
  - Life Sciences
release: "264"
---
# Add a Service Territory Member To a Service Territory Record

Configure records for service territory members assigned to a service territory. In Advanced Therapy Management, work procedure steps like apheresis are performed by medical staff at a particular hospital. To represent the medical staff, configure service territory members who are service resources assigned to a work type at a service territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d243192e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243192e66 ">To create Service Territory Member records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243192e66 ">Create, Read, Edit, Delete on Service Territory Member records</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Service Territories**.
2. Select the Service Territory record for which you want to add a service territory member.
3. In the Related tab, under Service Territory Member, click **New**.
4. Select the service resource modeled as an asset in a service territory. For example, Goodly Healthification Apheresis Medical Staff.
5. The service territory is preselected. For example, Goodly Healthification Infusion Center.
6. For Territory Type, select Primary.
7. Under Duration, select a start date and an end date, to indicate the date range during which the resource is a member of the service territory.
    
    ![A service territory member record with service resource, service territory, territory type, and start date and end date.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/admin_advanced_therapy_management_service_territory_member.png)
8. Save your changes.