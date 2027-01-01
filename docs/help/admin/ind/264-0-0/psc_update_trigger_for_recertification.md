---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 422ffcd381f2ddf9e20a2a7cadc55f4d7f98b1c01ece7a26851e998018fdd88e
title: Update the Apex Trigger to Screen Recertification Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_update_trigger_for_recertification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_update_trigger_for_recertification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c5898418561c689824f8d12ce92d05e7c6e17b35d5c8c2d1b43c935a847642d
description: Update the Apex trigger that runs when an individual application record of the category Benefit is created. Configure the trigger to publish a BMRecertEvent when a recertification application passes the screening and is in review. The event handler for BMRecertEvent updates the recertification status of the benefit assignment related to the application.
products:
  - Public Sector
release: "264"
---
# Update the Apex Trigger to Screen Recertification Applications

Update the Apex trigger that runs when an individual application record of the category Benefit is created. Configure the trigger to publish a BMRecertEvent when a recertification application passes the screening and is in review. The event handler for BMRecertEvent updates the recertification status of the benefit assignment related to the application.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40441e63">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40441e63 ">To update Apex triggers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40441e63 ">Author Apex</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in Object Manager, select **Individual Application**.
2. Click **Triggers**.
3. For ProcessIAForBenefitAssistance, click ![actions menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/click_down_icon.png), and then select **Edit**.
4. Paste this code in the text box. Replace Omnistudio-Namespace-Prefix with the namespace prefix of the Omnistudio package installed in your org.
    
    Find the namespace prefix of the Omnistudio package on the Installed Packages page in Setup.
    
    ```
    trigger ProcessIAForBenefitAssistance on IndividualApplication (after update) {
        String procedureNameForNewIA = 'BenefitManagement_ProcessIndividualApplication';
        Map <String, Object> ipInput = new Map <String, Object> ();
        Map <String, Object> ipOutput = new Map <String, Object> ();
        Map <String, Object> ipOptions = new Map <String, Object> ();
        
        // List to hold the Platform Events to be published
        List<BMRecertEvent__e> eventsToPublish = new List<BMRecertEvent__e>();
        
        // Iterate through the inserted or updated records
        for (IndividualApplication ia : Trigger.new) {
            if(ia.Status == 'Submitted' && ia.Category == 'Benefit') {
                String recordId = ia.Id;
                ipInput.put('RecordId', recordId);
            
                /* Call the IP via runIntegrationService, and save the output to ipOutput */
                ipOutput = (Map <String, Object>) Omnistudio-Namespace-Prefix.IntegrationProcedureService.runIntegrationService(procedureNameForNewIA, ipInput, ipOptions);
                System.debug('IP Output: ' + ipOutput);
                IndividualApplication iaRecord = [SELECT Id, Status, ApplicationType, Category FROM IndividualApplication WHERE Id = :ia.Id];
                if(iaRecord.Status != 'Denied' && iaRecord.ApplicationType == 'Recertification'){
                    BMRecertEvent__e event = new BMRecertEvent__e();
                    
                    // Set fields on the Platform Event based on the inserted or updated record
                    event.RecordId__c = iaRecord.Id;
                    
                    // Add the Platform Event to the list of events to be published
                    eventsToPublish.add(event);
                }
            }             
        }
        
        // Publish the list of Platform Events
        if (!eventsToPublish.isEmpty()) {
            EventBus.publish(eventsToPublish);
        }
    }
    ```
5. Save your changes.