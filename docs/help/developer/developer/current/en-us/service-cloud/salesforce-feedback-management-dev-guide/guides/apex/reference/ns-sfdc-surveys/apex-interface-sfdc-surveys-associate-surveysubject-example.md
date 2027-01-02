---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 800b38ff34ebfc8c8d7c2c11924d541fe69a48ef6bd23d3bd6a41a48b606b2f6
title: Example Implementation to Associate SurveySubjects with SurveyInvitation and SurveyResponses
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/apex/reference/ns-sfdc-surveys/apex-interface-sfdc-surveys-associate-surveysubject-example.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/apex-interface-sfdc-surveys-associate-surveysubject-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5fa7d2af9143ce103340d717289d43335d613f759c386f248d704f47845855b
products:
  - Feedback Management
---

# Example Implementation to Associate SurveySubjects with SurveyInvitation and SurveyResponses

If no survey responses are populated, create a custom code to associate SurveySubjects with SurveyInvitation and SurveyResponses.

This example shows how to associate SurveySubjects with SurveyInvitation and SurveyResponses.


```apex
public with sharing class CreateEntriesInSurveyInvitationRespRL {
    // Utility to create SurveyInvitation and SurveySubject record
    public static void addEntry(String associatedRecordId, String surveyId, String participantId) {
        String invitationId = createSurveyInvitation(surveyId, participantId);
 
        createSurveySubject(invitationId, associatedRecordId);
    }
 
    // Create an unauthenticated invitation by setting the surveyId and participantId
    private static String createSurveyInvitation(String surveyId, String participantId) {
        SurveyInvitation surveyInv = new SurveyInvitation();
        surveyInv.Name = 'SurveyInvitationForCase'; // add your survey invitation name here
        surveyInv.ParticipantId = participantId;
        surveyInv.CommunityId = '0DBRM0000004n4y'; //add your community id here
        surveyInv.OptionsAllowGuestUserResponse = true;
        surveyInv.SurveyId = surveyId;
 
        // Insert the SurveyInvitation Record
        insert as user surveyInv;
 
        return surveyInv.Id;
    }
 
    // Associate the above invitation to the required record (eg: Case, Opportunity...)
    private static void createSurveySubject(String invitationId, String associatedRecordId) {
        SurveySubject subj = new SurveySubject();
        subj.Name = 'Sur_Subject_for_invitation';
        subj.ParentId = invitationId; // similary you can use survey response id to associate survey subject to a response record.
        subj.SubjectId = associatedRecordId;
 
        // Insert the SurveySubject Record
        insert as user subj;
    }
}
 
 
 
//Use this trigger to create a survey subject record associated to
//the Survey Response record
 
trigger SurveyResponseForCaseTrigger on SurveyResponse (after insert) {
        
    System.debug('Inside Survey response trigger ');
     for(SurveyResponse sr: Trigger.New)
    {
      SurveySubject subj = new SurveySubject();
        subj.Name = 'Sur_Subject_for_response';
        subj.ParentId = sr.id; //Associating survey response id
        
       //Get the associatedRecordId recordId (like Case, Opportunity etc) using the SurveyInvitation Id and 
       //assigning it to SubjectId, assuming we inserted SurveySubject record for the associated invitation 
       //using the previous code
       
       List<SurveySubject> SurSubj=[select subjectid from SurveySubject where parentid = :sr.invitationId WITH USER_MODE];
        for(SurveySubject sub:SurSubj){
            String ids=String.valueOf(sub.subjectid).substring(0,3);
            if('500'.equals(ids)){
                
                subj.SubjectId =sub.subjectid;
        // Insert the SurveySubject Record
            insert as user subj;
                break;
        
            }
    
}

```

