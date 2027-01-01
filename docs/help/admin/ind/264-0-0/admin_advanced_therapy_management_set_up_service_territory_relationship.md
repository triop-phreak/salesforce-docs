---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ca25ef619b5b02eaf967a9497cdacd3119d20c20434729d92c578fda0aa6d0e
title: Set Up a Service Territory Relationship in Advanced Therapy Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_set_up_service_territory_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_service_territory_relationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 921df4b88158c931993fc09d3f698e62e2bfaffa49996b945288097ecde94641
description: Help Multi-Step Scheduling users narrow down their searches by establishing site-to-site relationships for service territories where consecutive work procedure steps are performed.
products:
  - Life Sciences
release: "264"
---
# Set Up a Service Territory Relationship in Advanced Therapy Management

Help Multi-Step Scheduling users narrow down their searches by establishing site-to-site relationships for service territories where consecutive work procedure steps are performed.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d172944e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172944e66 ">To access Multi-Step Scheduling features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172944e66 ">
              <p>Multi-Step Scheduling permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Multi-Step Scheduling
                features</p>
            </td>

          </tr>
        </tbody>
      </table>

For example, if apheresis is held at Goodly Healthification Apheresis Center, the next work procedure step—manufacturing—is at Goodly Healthification Manufacturing Center.

1. From the App Launcher, find and select **Service Territory Relationships**.
2. Click **New**.
3. Select a service territory. For example, select the service territory associated with work type apheresis, Goodly Healthification Apheresis Center.
4. Select the work type associated with the selected service territory. In our example, Apheresis CGT.
5. Select the service territory to establish a site-to-site relationship for the next work type with. In our example, select the service territory where the manufacturing work type is performed, Goodly Healthification Manufacturing Center.
    
    ![A service territory relationship record with service territory, related service territory, and work type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/admin_advanced_therapy_management_service_territory_relationship.png)
6. Save your changes.