---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abcf452b45d5cb7a6fec57785a45dad2f9815975690069dc0c20206a7bebbba3
title: Sample Apex Trigger to Create Case Related Records for Roster File Mapping Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_sample_apex_trigger_for_roster_file_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_sample_apex_trigger_for_roster_file_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 069b34a049837987561ab3452be63213dea4268c119d8d440e0da9e9b0935e59
description: Use a sample Apex trigger to create case-related files from content documents linked to cases that have a Roster record type.
products:
  - Health
release: "264"
---
# Sample Apex Trigger to Create Case Related Records for Roster File Mapping Request

Use a sample Apex trigger to create case-related files from content documents linked to cases that have a Roster record type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d135970e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135970e66 ">To define, edit, delete, set security, and set version settings for Apex
              classes</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135970e66 ">Author Apex</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135970e66 ">To run Apex tests</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135970e66 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

When an email is sent with an attachment or a roster file is submitted through the provider portal, a case is created, and the attachment is called 'ContentDocument'. A 'ContentDocumentLink' connects a 'ContentDocument' to the case. When a 'ContentDocumentLink' is created or inserted, the sample Apex trigger is invoked.

The sample Apex trigger processes each ContentDocumentLink to identify documents linked to cases. It then creates 'CaseRelatedFiles' records for documents that are related to cases with a record type that matches 'rosterCaseRecordTypeName' and where the attachment is a CSV file.

Create the **RosterEntitiesCreation** trigger.

1. Select **File** | **New** | **Apex Trigger**.
2. For the trigger name, enter RosterEntitiesCreationTrigger, and select **ContentDocumentLink** from the sObject picklist.
3. Delete the auto-generated content and paste this sample apex trigger as a reference to create an apex trigger that suits your Roster File Mapping request.

The ‘rosterCaseRecordTypeName’ is set to **Roster**. Update it as needed.

`trigger RosterEntitiesCreationTrigger on ContentDocumentLink (after insert) {     List<ContentDocumentLink> contentDocumentLinkRecords = new List<ContentDocumentLink>();     List<CaseRelatedFile> caseRelatedFileList = new List<CaseRelatedFile>();          //To be changed by the System Administrator     final String rosterCaseRecordTypeName = 'Roster';             // Collect all Content Document Link records related to Case having rosterCaseRecordTypeName record type     for (ContentDocumentLink contentDocumentLink : Trigger.new) {         if (contentDocumentLink.LinkedEntityId.getSObjectType() == EmailMessage.sObjectType) {             List<EmailMessage> linkedEmailMessage = [SELECT ParentId FROM EmailMessage WHERE Id = :contentDocumentLink.LinkedEntityId LIMIT 1];             List<Case> cases = [SELECT Id, RecordTypeId FROM Case WHERE Id = :linkedEmailMessage.get(0).ParentId LIMIT 1];             if (!cases.isEmpty() && cases.get(0).RecordTypeId != null) {                 // Query the RecordType object to get the Record Type Name                 RecordType rt = [SELECT Name FROM RecordType WHERE Id = :cases.get(0).RecordTypeId LIMIT 1];                 if (rt != null && rt.Name.equals(rosterCaseRecordTypeName)) {                     CaseRelatedFile caseRelatedFile = new CaseRelatedFile();                         caseRelatedFile.CaseId = cases.get(0).Id;                     caseRelatedFile.ContentDocumentId  = contentDocumentLink.ContentDocumentId;                                          ContentDocument document = [SELECT FileType FROM ContentDocument WHERE Id = :caseRelatedFile.ContentDocumentId LIMIT 1];                     if (document != null && document.FileType == 'CSV') {                         caseRelatedFileList.add(caseRelatedFile);                     }                 }             }         }         else if (contentDocumentLink.LinkedEntityId.getSObjectType() == Case.sObjectType) {             String linkedEntityId = contentDocumentLink.LinkedEntityId;             List<Case> cases = [SELECT Id, RecordTypeId FROM Case WHERE Id = :linkedEntityId LIMIT 1];             if (cases.get(0).RecordTypeId != null) {                 // Query the RecordType object to get the Record Type Name                 RecordType rt = [SELECT Name FROM RecordType WHERE Id = :cases.get(0).RecordTypeId LIMIT 1];                 if (rt != null && rt.Name.equals(rosterCaseRecordTypeName)) {                     ContentDocument document = [SELECT FileType FROM ContentDocument WHERE Id = :contentDocumentLink.ContentDocumentId LIMIT 1];                     if (document != null && document.FileType == 'CSV') {                         contentDocumentLinkRecords.add(contentDocumentLink);                     }                 }             }         }     }          if(!caseRelatedFileList.isEmpty()) {         try {             insert caseRelatedFileList;         }          catch (Exception e) {             System.debug('Error occurred in RosterFileRelatedObjectsCreationService: ' + e.getMessage());         }     }          if (!contentDocumentLinkRecords.isEmpty()) {         try {             // Instantiate the service class             healthcloudext.RosterFileRelatedObjectsCreationService rosterFileRelatedObjectsCreationService = new healthcloudext.RosterFileRelatedObjectsCreationService();             // Call the method to create case related file for the content document link record             rosterFileRelatedObjectsCreationService.createCaseRelatedFiles(contentDocumentLinkRecords);         }         catch(Exception e) {             // Log the exception message             System.debug('Error occurred in RosterFileRelatedObjectsCreationService: ' + e.getMessage());         }      } }`