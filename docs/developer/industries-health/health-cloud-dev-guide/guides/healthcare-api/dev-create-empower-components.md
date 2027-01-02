---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34ae05f850747b691318d5cbe71013b39e96df92f72f1ee76ea99c7855daa979
title: Create Your Own Health Cloud Empower Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/dev-create-empower-components.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/dev-create-empower-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15496b725e8e41bd8138d86c598a064030c9d111500f02e7445624ca5da0eed9
products:
  - Health
---

# Create Your Own Health Cloud Empower Components

Use these examples to help you create custom Health Care Empower components.

- Create a component that works with the care plan selector

    - : You can create a component to display custom objects or information for a care plan or for a patient or member. For example:

      -   For a custom object, display the related list of records for the care plan.
      -   Display a list of the EHR records for the person, such as medications or visits.
      -   Display the list of care plan problems or goals.
      -   Display a graph of medical device measurements or lab results.
      -   Display details of the care plan.

      The custom components are used with the Empower care plan selector, so you must handle the HcCommunityEventCarePlanSelected event.

      For example:

      .cmp file

      
      ```apex
      <aura:component implements="forceCommunity:availableForAllPageTypes" access="global"
              >
            <!-- attributes here -->
      
         <aura:handler event="HcCommunityEventCarePlanSelected" action="{!c.onCarePlanChange}"/>
      
            <!-- display data here -->	
      
      </aura:component>
      ```

      controller.js file

      
      ```apex
      ({
      	onCarePlanChange : function(component, event, helper) {
              var carePlanId = event.getParam("carePlanId");
              var patientId = event.getParam("patientId");
              // do some action here to update the data/layout of the component
      	}
      })
      
      ```

- Create a custom component that replaces the care plan selector

    - : You can create a substitute component for the care plan selector. For example, the custom component could have a select list that displays different information or behaves differently than the one included in the package. Or you could add a text search box to find a name or medical record number.

      The component must fire the HcCommunityEventCarePlanSelected event trigger.

      .cmp file

      
      ```apex
      <aura:component implements="forceCommunity:availableForAllPageTypes" access="global" >
              <!-- attributes here --> 
         <aura:registerEvent name="carePlanChange" type="c:HcCommunityEventCarePlanSelected"/>
              <!-- display data here --> 
      </aura:component>
      ```

      controller.js file

      
      ```apex
      ({ 
             onSomeActionInTheComponent : function(component, event, helper) { 
                var carePlanId = [get from component];
                // OR 
                var patientid = [get from component]; 
                var carePlanEvent = 
                   $A.get("e.HcCommunityEventCarePlanSelected"); 
                   carePlanEvent.setParams({ 
                      'carePlanId': carePlanId, 
                      'patientId': patientId 
                   }).fire(); 
             } 
      }) 
      ```

**See Also**  


-   [Admin Guide: Customize Fields in the Health Cloud Empower Lightning Components](https://developer.salesforce.com/docs/atlas.en-us.health_cloud.meta/health_cloud/admin_care_team_component_field_set.htm)

