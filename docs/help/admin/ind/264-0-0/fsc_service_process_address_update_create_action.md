---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d077c277929e6e0ee7ed5d135b6bad4c9243beef2876ef739bbf7ece3ae33767
title: Create Address Update Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_service_process_address_update_create_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_service_process_address_update_create_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc947ed085d74d9cb36b555aea735f6a347ad2103a3e5d39355e74e938cc88e1
description: Create an action launcher deployment that uses the service process template to give your users quick access to the Address Update OmniScript. If you have an existing action launcher deployment, add the Address Update OmniScript to it.
products:
  - Financial Services
release: "264"
---
# Create Address Update Action

Create an action launcher deployment that uses the service process template to give your users quick access to the Address Update OmniScript. If you have an existing action launcher deployment, add the Address Update OmniScript to it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d164192e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164192e69 ">To set up Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164192e69 ">
              <p>Industries Service Process, Industry Service Excellence, OmniStudio, Document
                Checklist, Business Rules Engine</p>
              <p>Case, Service Catalog Request, and Document
                Checklist Items objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>Decision Matrix, Decision Matrix Columns, Decision Matrix Rows,
                Decision Matrix Versions, Expression Set, Expression Set Object Aliases,
                Expression Set Step Relationships, Expression Set Versions objects Read, Create,
                Edit, Delete, View All Records</p>
              <p>AND</p>
              <p>Financial Services Cloud
                Extension</p>
              <p>OR</p>
              <p>Financial Services Cloud Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial
                Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164192e69 ">To use Address Update service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164192e69 ">
              <p>Industries Service Process, Industry Service Excellence, OmniStudio, Document
                Checklist, and Business Rules Engine</p>
              <p>Case, Service Catalog Request, and Document
                Checklist Items objects: Read, Create, Edit, Delete</p>
              <p>Decision Matrix,
                Decision Matrix Columns, Decision Matrix Rows, Decision Matrix Versions,
                Expression Set, Expression Set Object Aliases, Expression Set Step Relationships,
                Expression Set Versions objects: Read, View All Records</p>
              <p>AND</p>
              <p>Financial
                Services Cloud Extension OR FSC Service</p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Action Launcher, then click **Action Launcher**.
    
    If you can’t see Action Launcher, you need the Industries Service Excellence permission set. Contact your Salesforce Admin for help.
2. Click **New Deployment**.
3. Click **Next**.
4. Enter a Label and API Name.
5. In Guidance to Show, select **Flows and Quick Actions** and **OmniScripts**.
6. Click **Next**.
    
    ![Set up the new deployment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_address_update/fsc_service_process_address_update_action_step.png)
7. In the Available Objects list, select **Account** and move it to the Selected Objects list.
    
    The selected objects determine the objects where you can show the action.
8. Click **Next**.
9. In Select actions to add, select all the actions.
10. Click **Next**.
11. In Select frequently used actions, select Action API Name **/FSCAddressUpdate/CreateRequest/English** Omniscript.
    
    The OmniScript must be activated to see it in the list.
    
    If you created a unique OmniScript with a different name, select your customized OmniScript.
12. Click **Save**.

#### See Also

- [_Salesforce Help_: Action Launcher](https://help.salesforce.com/s/articleView?id=ind.the_action_launcher_component.htm&type=5&language=en_US)