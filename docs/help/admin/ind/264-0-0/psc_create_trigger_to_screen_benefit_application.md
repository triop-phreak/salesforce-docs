---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e9e15093884b1fb65d1a2b0d6636eb2e3fd1cfa9318a8563d6ad22e214abc65
title: Create a Trigger to Screen Benefit Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_trigger_to_screen_benefit_application.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_trigger_to_screen_benefit_application.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9795ea7b9f6caf48f085938afa35a58057ddc7c70c5543cb0c769f78e6bac485
description: Create a trigger to call an Integration Procedure when an individual application record is created for a benefit applicant assessment application. The Integration Procedure performs basic screening on the application, such as checking whether the participants named in the application are U.S. citizens. If the application fails the screening, then the Integration Procedure denies the application. If the application passes, then the Integration Procedure queues it for caseworkers to review.
products:
  - Public Sector
release: "264"
---
# Create a Trigger to Screen Benefit Applications

Create a trigger to call an Integration Procedure when an individual application record is created for a benefit applicant assessment application. The Integration Procedure performs basic screening on the application, such as checking whether the participants named in the application are U.S. citizens. If the application fails the screening, then the Integration Procedure denies the application. If the application passes, then the Integration Procedure queues it for caseworkers to review.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13973e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13973e63 ">To define Apex triggers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13973e63 ">Author Apex</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in Object Manager, select **Individual Application**.
2. Click **Triggers** and then click **New**.
3. On the Version Settings tab, click **Select to Add Installed Package** and then select **Omnistudio**.
4. On the Apex Trigger tab, select **is active**.
5. In the text box, paste the following code. Replace Omnistudio-Namespace-Prefix with the namespace prefix of the Omnistudio package installed in your org.
    
    Find the namespace prefix of the Omnistudio package on the Installed Packages page in Setup.
    
    ```
    trigger ProcessIAForBenefitAssistance on IndividualApplication (after update) {
        String procedureName = 'BenefitManagement_ProcessIndividualApplication';
        Map <String, Object> ipInput = new Map <String, Object> ();
        Map <String, Object> ipOutput = new Map <String, Object> ();
        Map <String, Object> ipOptions = new Map <String, Object> ();
        
        for (IndividualApplication ia: trigger.new) {
           
            /* Populating input map for an Integration Procedure. Follow whatever structure your VIP expects */
            if(ia.Status == 'Submitted' && ia.Category == 'Benefit') {
                String recordId = ia.Id;
                ipInput.put('RecordId', recordId);
            
                /* Call the IP via runIntegrationService, and save the output to ipOutput */
                ipOutput = (Map <String, Object>) Omnistudio-Namespace-Prefix.IntegrationProcedureService.runIntegrationService(procedureName, ipInput, ipOptions);
            
                System.debug('IP Output: ' + ipOutput);
            }
        }
    }
    ```
6. Save your changes.