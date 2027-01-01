---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3de9437994b7fdaa9e8657f89a483fd1d8d141a19c15ec6b428912579693ad9
title: Set Up a Service Resource for Advanced Therapy Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_set_up_a_service_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_a_service_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63cf99921a99820580cd0517f5b1426e333b7f1a19ba80a11f6771e954064357
description: A service resource is an agent or crew that performs a work type at a service territory. A service resource can also refer to a particular meeting room, facility, or even an asset assigned to a service territory. In Advanced Therapy Management, service resources are medical staff modeled as an asset at a service territory where a work type, such as apheresis, is performed.
products:
  - Life Sciences
release: "264"
---
# Set Up a Service Resource for Advanced Therapy Management

A service resource is an agent or crew that performs a work type at a service territory. A service resource can also refer to a particular meeting room, facility, or even an asset assigned to a service territory. In Advanced Therapy Management, service resources are medical staff modeled as an asset at a service territory where a work type, such as apheresis, is performed.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68172e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68172e69 ">To create Service Resource records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68172e69 ">Create, Read, Edit, Delete on Service Resource records</td>

          </tr>
        </tbody>
      </table>

First create a record for the asset, and then create a service resource with the associated asset.

1. From the App Launcher, find and select **Assets**.
2. Click **New**.
3. Add a name for the asset. For example, Goodly Healthification Apheresis Asset.
4. Associate the asset with an account. For example, select the account of the service territory.
5. Save your changes.
6. From the App Launcher, find and select **Service Resource**.
7. Click **New**.
8. Add a name for the service resource. For example, Goodly Healthification Apheresis Medical Staff.
9. Select the asset you created in the previous steps.
10. In Resource Type, select **Asset**.
11. Select **Active**.
    
    ![A service resource record with name, asset, resource type, and a checkbox for active.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/admin_advanced_therapy_management_service_resource.png)
12. Save your changes.

Repeat the steps to create assets and service resources for each work procedure step that is performed at a service territory.

#### See Also

- [_Salesforce Help_: Set Up Service Resources in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_service_resources.htm&type=5&language=en_US)