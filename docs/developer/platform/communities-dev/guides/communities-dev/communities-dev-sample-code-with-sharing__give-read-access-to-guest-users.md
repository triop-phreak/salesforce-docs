---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7533872259f432f21a4d1f3b3bd814a6b214ac7d9ff8d5df32d00e77e7a13664
title: "Sample Code With Sharing: Give Guest Users Access to Read Records"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-sample-code-with-sharing__give-read-access-to-guest-users.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-sample-code-with-sharing__give-read-access-to-guest-users.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9291d631254749180e2332cb618731114e0bf9df2ff3cf88be06a20c6e4680d2
products:
  - Experiences
---

# Sample Code With Sharing: Give Guest Users Access to Read Records

In this collection of code samples, the guest user enters a date range and then views events within that range. The guest user has read access to the records via sharing rules.

**important:** Before you give read access to guest users, see [Give Guest Users Access to Read Records](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-give-guest-users-read-access-to-records.md).

## Aura Component: DisplayEvents.cmp

This sample Aura component displays two `lightning:input` components, where the user enters a start and end date to view events. The `lightning:card` component displays each event’s `StartDateTime`, `EndDateTime`, `Subject`, and `Location`.

```html
<aura:component controller="GuestUserEventsAuraController">

    <aura:attribute name="events" type="Event[]"/>
    <aura:attribute name="StartDate" type="String" default=""/>
    <aura:attribute name="EndDate" type="String" default=""/>

    <lightning:input type="datetime" name="StartDate" value="{!v.StartDate}" aura:id="StartDate" label="Start after: " required="true"/>
    <lightning:input type="datetime" name="EndDate" value="{!v.EndDate}" aura:id="EndDate" label="End before: " required="true"/>
    <lightning:button name="Submit" variant="brand" label="Find events" title="Find events" onclick="{!c.handleSearch}"/>
    
    <lightning:card title="Events">
        <p class="slds-p-horizontal--small">
            <aura:iteration items="{!v.events}" var="event">
                {!event.Subject} ({!event.Location}) starts at {!event.StartDateTime} and ends at {!event.EndDateTime} <br/>
            </aura:iteration>
        </p>
    </lightning:card>
</aura:component>

```

## Component Controller: DisplayEventsController.js

This sample JavaScript controller processes events for the Aura component and calls the methods in the helper file.

```javascript
({
    handleSearch : function(component, event, helper) {
        helper.doSearch(component, event, helper);
    }
})

```

## JavaScript Helper: DisplayEventsHelper.js

This JavaScript helper creates an asynchronous request to find events within the two timestamps that the user submitted and defines the actions to take when the request completes.

```javascript
({
        doSearch : function(component, event, helper) {
            var start_date = component.find("StartDate").get("v.value");
            var end_date = component.find("EndDate").get("v.value");
            var action = component.get("c.searchEvents");
            action.setParams({
                "start_date": start_date,
                "end_date": end_date
            });
            action.setCallback(this, function(response){
                component.set("v.events", response.getReturnValue());
            });
            $A.enqueueAction(action);
        }
})

```

## Apex Controller: GuestUserEventsAuraController.cls

This sample Apex controller receives the call to find records from the JavaScript helper. It selects events that match these criteria:

-   The event’s `StartDateTime` is greater than the `Start_Date` parameter.
-   The event’s `EndDateTime` is less than the `End_Date` parameter.
-   The event’s `isPrivate` value is `False`.
-   The event’s `isArchived` value is `False`.

The query returns these fields for each of the events:

-   `StartDateTime`
-   `EndDateTime`
-   `Location`
-   `Subject`
-   `Id`

Because the guest users don’t need the record ID, a `for` loop copies all the other fields to a new Event object. Then, we add the new objects to a new list and return that list to the client.

The guest user has access to the records with sharing rules, so we define the class with the `with sharing` keyword.

**note:** Any system or individual on the internet can invoke `@AuraEnabled` methods. Protect the execution of the method by implementing procedural access checks. Make sure that the query selects only the desired records and only the required fields.


```class
public with sharing class GuestUserEventsAuraController {
	
    @AuraEnabled
    public static List<Event> searchEvents(Datetime start_date, Datetime end_date){
        List<Event> results = [SELECT Event.Subject,
                                  Event.StartDateTime,
                                  Event.EndDateTime,
                                  Event.Location
                FROM Event 
                WHERE Event.EndDateTime<:end_date AND 
                      Event.StartDateTime>:start_date AND 
                      Event.isPrivate=False AND 
                      Event.isArchived=False];

        List<Event> filtered_events = new List<Event>();
        for (Event event : results) {
            Event new_event = new Event(Subject = event.Subject, 
                                                              StartDateTime = event.StartDateTime, 
                                                              EndDateTime = event.EndDateTime,
                                                              Location = event.Location);
            filtered_events.add(new_event);
        }
        return filtered_events;
    }
}

```

**See Also**  


-   [*Salesforce Developers Wiki*: Enforcing CRUD and FLS](https://developer.salesforce.com/wiki/enforcing_crud_and_fls)
-   [*Salesforce Help*: Secure Guest Users’ Sharing Settings and Record Access](https://help.salesforce.com/articleView?id=networks_secure_guest_user_sharing.htm)
-   [*Salesforce Help*: Sharing Rules](https://help.salesforce.com/articleView?id=security_about_sharing_rules.htm)
-   [*Apex Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_dev_guide.htm)
-   [*Lightning Aura Components Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/intro_framework.htm)

