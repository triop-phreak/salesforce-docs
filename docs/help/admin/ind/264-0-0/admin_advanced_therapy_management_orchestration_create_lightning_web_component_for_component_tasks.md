---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df90961422ab45a0b306e1badd9aab134b4f65967333805931600541e4e03fb1
title: Create a Lightning Aura Component for Tasks in Therapy Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_create_lightning_web_component_for_component_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_create_lightning_web_component_for_component_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e8215baee8fde7a3bad6f1fed827dd68f8d2b7dea40ae62bc3e2edd5a257263
description: Help users perform component tasks that involve navigating to different screens. Set up a Lightning Aura Component to help users navigate to the Schedule Appointments tab to book slots as part of a component task.
products:
  - Life Sciences
release: "264"
---
# Create a Lightning Aura Component for Tasks in Therapy Orchestration

Help users perform component tasks that involve navigating to different screens. Set up a Lightning Aura Component to help users navigate to the Schedule Appointments tab to book slots as part of a component task.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d171935e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171935e66 ">To create Aura Components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171935e66 ">Apex
              Class Access</td>

          </tr>
        </tbody>
      </table>

1. Click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/advanced_therapy_user_gear.png), and then select **Developer Console**
2. Click **Files** | **New** | **Lightning Component**.
3. In New Lightning Bundle, add a name and click **Submit**.
4. In the Component tab, delete the auto-generated content and paste this sample content.
    
    ```
    <aura:component implements="lightning:isUrlAddressable,force:appHostable,flexipage:availableForAllPageTypes">
        <aura:attribute name="pageReference" type="Object"/>
        <aura:handler name="init" value="{! this }" action="{! c.init }"/>
        <lightning:navigation aura:id="navService"/>
    </aura:component>
    ```
5. In the Controller tab, delete the auto-generated content and paste this sample content.
    
    ```
    ({
        init : function(cmp, event, helper) {
            var navService = cmp.find("navService");
            var pageReference = {
                type: 'standard__navItemPage',
                attributes: {
                    apiName: 'standard-ScheduleAppointments',
                    
                }
            };
            cmp.set("v.pageReference", pageReference);
            navService.navigate(pageReference);
        }
    })
    ```
6. Save your changes.

#### See Also

- [_Salesforce Help_: Create a Custom Component for a Component Task](https://help.salesforce.com/s/articleView?id=ind.retail_admin_concept_create_custom_comp.htm&type=5&language=en_US)