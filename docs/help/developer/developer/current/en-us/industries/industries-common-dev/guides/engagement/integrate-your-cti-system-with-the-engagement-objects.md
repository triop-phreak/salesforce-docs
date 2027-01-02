---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ab932379b8289da829f6e8b259461f6f2aba3eb2631d807dbbffde44a12b4ed
title: Integrate the Engagement Objects Into Your CTI System
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/integrate-your-cti-system-with-the-engagement-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/integrate-your-cti-system-with-the-engagement-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 119627f48aa1f774ea1a4d66b006e8d6a4d09ee1de515edfeb57dcd3ffdccf0c
products:
  - Industry Solutions
---

# Integrate the Engagement Objects Into Your CTI System

Modify your CTI adapter so that when a customer service representative (CSR) accepts an incoming call using the softphone, an engagement interaction record for the call is created. Engagement Interaction is part of the Engagement data model, which has two other objects, Engagement Attendee and Engagement Topic. These objects store details such as the start and end date and time of an interaction, what an interaction is about, and attendee details.

## Modifications to the CTI Adapter

**note:** We use the Open CTI demo adapter as an example to describe the changes that you’re required to make. To interact with the engagement objects, make similar modifications to your adapter using Engagement Connect APIs or the sObject API.

The Engagement Connect APIs ([REST](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/engagement_connect_apis.htm) or [Apex](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/service_excellence_apex_reference.htm)) provide a way to create, get, and delete engagement attendee, engagement interaction, and engagement topic records.

**note:** Using the Connect APIs, you can perform all three operations on all three engagement objects in a single API call.

Alternatively, use the sObject API to perform CRUD operations on the engagement objects.

The demo adapter triggers an Aura component code when an incoming call is accepted using the softphone. The `callInitiatedPanel.cmp` is displayed that contains the accept listener.



```nolang
<button class="slds-size--1-of-2 slds-button slds-button--brand"
onclick="{!c.accept}">Accept</button>
```

At the same time, an event is raised, which is captured by the `accept` method in the `callInitiatedPanelController.js` file.



```nolang
accept : function(cmp, event, helper) {
helper.renderConnectedPanel(cmp);
},
```

The method brings up the Connected panel defined in the helper. The panel contains the `SoftphoneContactSearchController` Apex class, which is called from the `callInitiatedPanelHelper.js` file.



```nolang
renderConnectedPanel : function(cmp){
    var recordId = cmp.get('v.recordId');
    var account = cmp.get('v.account');
    var recparam=(recordId)?recordId:'UNKNOWN';
    sforce.opencti.runApex({
        apexClass : 'SoftphoneContactSearchController',
        methodName : 'createEngagementInteraction',
        methodParams : 'recordId='+recparam ,
        callback : function(result) {
            cmp.getEvent('editPanel').setParams({
                label : 'Open CTI Softphone: ' + cmp.get('v.state')
            }).fire();
            if (result.success) {
                sforce.opencti.screenPop({
                    type : sforce.opencti.SCREENPOP_TYPE.SOBJECT,
                    params : { recordId : result.returnValue.runApex }
                });
            } else {
                throw new Error('Unable to make a call. Contact your admin.');
            }
            cmp.getEvent('renderPanel').setParams({
                type : 'c:connectedPanel',
                attributes : {
                    showDialPad : false,
                    recordId : recordId,
                    engagementId : result.returnValue.runApex,
                    callType : 'Inbound',
                    account : account,
                    recordName: cmp.get('v.recordName'),
                    presence : cmp.get('v.presence')
                }
            }).fire();
        }
    });
}
```

The `SoftphoneContactSearchController` Apex class contains the `createEngagementInteraction` method, which uses the connect API to create an engagement interaction record as shown in this example:



```nolang
// Create Engagement Interaction using connect API
webService static String createEngagementInteraction(String recordId) {
    system.debug('In create Engagement Interaction');
    ConnectApi.EngagementInteractionCreateInput interactionInput = new
ConnectApi.EngagementInteractionCreateInput();
    interactionInput.communicationChannel = 'Voice Call';
    interactionInput.attendeeVerified = false;
    interactionInput.startDateTime =
datetime.now().formatGMT('yyyy-MM-dd\'T\'HH:mm:ss.SSS\'Z\'');
    interactionInput.status = 'New';
    if(recordId !='UNKNOWN' ){
        interactionInput.initiatingAttendeeId = recordId;
        interactionInput.attendeeAuthenticated = true;
    }
    ConnectApi.EngagementsCreateInput containerInput = new
ConnectApi.EngagementsCreateInput();
    containerInput.engagementInteraction = interactionInput;
    ConnectApi.EngagementsCreateOutput output =
ConnectApi.EngagementContainerConnect.createEngagementInteraction(containerInput);
    return output.engagementInteraction.id;
}
```

if you want to create engagement attendee and engagement topic records along with the engagement interaction record using the connect API, you can change the input to the `createEngagementInteraction` method. . This example shows how to create engagement attendee records using the Connect API:



```nolang
List<ConnectApi.EngagementAttendeeCreateInput> eaList = new
List<ConnectApi.EngagementAttendeeCreateInput>();
ConnectApi.EngagementAttendeeCreateInput internalAttendeeInput = new
ConnectApi.EngagementAttendeeCreateInput();
internalAttendeeInput.startDateTime =
datetime.now().formatGMT('yyyy-MM-dd\'T\'HH:mm:ss.SSS\'Z\'');
internalAttendeeInput.internalAttendeeId = UserInfo.getUserId();
eaList.add(internalAttendeeInput);
if(recordId !='UNKNOWN' ){
    ConnectApi.EngagementAttendeeCreateInput externalAttendeeInput = new
ConnectApi.EngagementAttendeeCreateInput();
    externalAttendeeInput.startDateTime =
datetime.now().formatGMT('yyyy-MM-dd\'T\'HH:mm:ss.SSS\'Z\'');
    externalAttendeeInput.externalAttendeeId = recordId;
    eaList.add(externalAttendeeInput);
}
interactionInput.engagementAttendees = eaList;
```

Engagement attendee records for internal attendees of an engagement are automatically created after an engagement interaction record is created. If necessary, stop the automatic creation of engagement attendee records by turning off the [Auto-Creation of Internal Attendee Record](https://help.salesforce.com/s/articleView?id=ind.disable_automatic_creation_of_attendees.htm&type=5) org preference.

When the call ends, another Aura component code is triggered.



```nolang
<button aura:id="endcall" class="slds-size--1-of-2 slds-button slds-button--destructive" onclick="{!c.endCall}">End</button>
```

The `endCall` listener invokes the `endCall` method in the `connectedPanelController.js` file.



```nolang
endCall: function(cmp, event, helper) {
sforce.opencti.runApex({
apexClass : 'SoftphoneContactSearchController',
methodName : 'updateEngagementInteraction',
methodParams : 'recordId=' + cmp.get('v.engagementId'),
callback : function(result) {
if (result.success) {
} else {
throw new Error(
'Unable to update EI. Contact your admin.');
}
helper.logCall(cmp, function(response) {
cmp.getEvent('renderPanel').setParams({
type : 'c:phonePanel',
toast : {'type': 'normal', 'message': 'Call was ended.'},
attributes : { presence : cmp.get('v.presence')}
}).fire();
})
var param = {callback:
function(response) {
if (response.success) {
console.log('API method call executed successfully! returnValue:', response.returnValue);
} else {
console.error('Something went wrong! Errors:', response.errors);
}
}};
sforce.opencti.refreshView(param);
}
});
}
```

If necessary, add methods to update engagement interaction, engagement attendee, and engagement topic records to the `SoftphoneContactSearchController` Apex class.

Alternatively, use the sObject API to perform CRUD operations on the engagement objects. This example shows how to create or edit engagement attendee or engagement topic records using the sObject API:



```nolang
//Create Engagement Attendee
List<EngagementAttendee> eaList = new List<EngagementAttendee>();
EngagementAttendee internalAttendeeInput = new EngagementAttendee();
internalAttendeeInput.EngagementId = output.engagementInteraction.id;
internalAttendeeInput.StartDateTime = datetime.now();
3
Integrate Your CTI System with the Engagement Objects
internalAttendeeInput.InternalAttendeeId = UserInfo.getUserId();
eaList.add(internalAttendeeInput);
insert eaList;
System.debug('EI Created'+eaList.get(0).id);
//Update Engagement Attendee
EngagementAttendee internalAttendee=[select id from EngagementAttendee where
EngagementId=:output.engagementInteraction.id];
internalAttendee.EndDateTime = datetime.now();
internalAttendee.IsVerified = true;
internalAttendee.Role='Self';
update internalAttendee;
System.debug('EA updated'+internalAttendee.EndDateTime);
//Create Engagement Topic
List<EngagementTopic> topicList = new List<EngagementTopic>();
EngagementTopic topic = new EngagementTopic();
topic.EngagementId = output.engagementInteraction.id;
topic.Name = 'Address Change';
topicList.add(topic);
insert topicList;
System.debug('ET Created'+topicList.get(0).id);
//Update Engagement Topic
EngagementTopic engagementTopic = [select id from EngagementTopic where
EngagementId=:output.engagementInteraction.id];
engagementTopic.ProcessFailureReason = 'Job Shift';
update engagementTopic;
```
