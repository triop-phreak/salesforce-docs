---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2419881710e1d0bd079cbf3e539986810e4ce83b1e9928221919d5bf91600e9e
title: Set Up a Service Territory for Advanced Therapy Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_set_up_a_service_territory.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_a_service_territory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b6c6cfdf4c4f9cb1274a0e4c429aa89e79d64e381f7ec2c5e718809e87d715a
description: A service territory is a location or region where a work is performed by a service resource. In Advanced Therapy Management, service territories are the locations where a work procedure, such as Cell and Gene Therapy, takes place.
products:
  - Life Sciences
release: "264"
---
# Set Up a Service Territory for Advanced Therapy Management

A service territory is a location or region where a work is performed by a service resource. In Advanced Therapy Management, service territories are the locations where a work procedure, such as Cell and Gene Therapy, takes place.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55162e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55162e66 ">To create Service Territory records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55162e66 ">Create, Read, Edit, Delete on Service Territory records</td>

          </tr>
        </tbody>
      </table>

Set up operating hours to represent the hours in which the service territory is active.

First create a parent service territory for the work procedure organization where the work procedure is performed. Then, create service territories for the locations where work procedure steps such as apheresis, manufacturing, and infusion are performed.

1. From the App Launcher, find and select **Service Territories**.
2. Click **New**.
3. Enter a name for the service territory. For example, Goodly Healthification Cell and Gene Therapy Center.
4. Select the hours during which the service territory is operational.
5. Select **Active**.
    
    ![A service territory record with name, operating hours, and a checkbox for active.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/admin_advanced_therapy_management_service_territory.png)
6. Click **Save & New**.
7. Enter a name for the service territory. For example, Goodly Healthification Apheresis Center.
8. Select the parent service territory to indicate where the work procedure is performed. Select a parent service territory only if you’re creating service territories for work types.
9. Select the hours during which the service territory is operational.
10. Select **Active**.
11. Save your changes.

#### See Also

- [_Salesforce Help_: Set Up Service Territories in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_st.htm&type=5&language=en_US)