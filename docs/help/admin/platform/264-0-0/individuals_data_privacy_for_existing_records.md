---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fc53c420bc0c62ab92821d550cd1d24a02c9749c0a75f9ec7868f8eca7eba78
title: Track Certain Data Privacy Preferences for Leads and Contacts Already in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/individuals_data_privacy_for_existing_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.individuals_data_privacy_for_existing_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c535c937c0328d7b21c46eebfc7abdf3255efc0c624e5595ad1d15eeb0262541
description: Create data privacy records based on the Individual object for leads and contacts already in Salesforce using scripts.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Track Certain Data Privacy Preferences for Leads and Contacts Already in Salesforce

Create data privacy records based on the Individual object for leads and contacts already in Salesforce using scripts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions, including partner and customer community users.</td></tr></tbody></table>

These scripts create unique data privacy records for each lead and contact. Keep in mind, if you already have any data privacy records for your leads and contacts, this script creates duplicate records.

## Create Data Privacy Records for Contacts

Create data privacy records and link them to contacts already in Salesforce when you run this script.

```
global class CreateIndividualFromContact implements Database.Batchable<sObject> {
    global Database.Querylocator start(Database.BatchableContext BC) {
       //Query to fetch contacts that don't have Individual created. You may modify the query to add custom fields  
       //Please add  "IsPersonAccount = false" condition to below query to exclude person accounts
       return Database.getQueryLocator('Select FirstName, LastName, Salutation from Contact where IndividualId = NULL');
    }
    
    global void execute(Database.BatchableContext BC, List<Contact> contactList) { 
        Map<Id, Individual> individualRecordsToCreate = new Map<Id, Individual>();
        for(Contact con : contactList) {
            individualRecordsToCreate.put(con.Id, new Individual(FirstName = con.FirstName, LastName = con.LastName, Salutation=con.Salutation));
        }
        insert individualRecordsToCreate.values();
        for(Contact con : contactList) {
            con.IndividualId = individualRecordsToCreate.get(con.Id).Id;
        }
        update contactList;
    }
    
    global void finish(Database.BatchableContext BC) {}
   
}
```

## Create Data Privacy Records for Leads

Create data privacy records and link them to leads already in Salesforce when you run this script.

```
global class CreateIndividualFromLead implements Database.Batchable<sObject> {

    global Database.Querylocator start(Database.BatchableContext BC) {
       //Query to fetch non-converted Leads that don't have Individual created. You may modify the query to add custom fields  
       return Database.getQueryLocator('Select FirstName, LastName, Salutation from Lead where IsConverted = false and IndividualId = NULL');
    }
    
    global void execute(Database.BatchableContext BC, List<Lead> leadList) { 
        Map<Id, Individual> individualRecordsToCreate = new Map<Id, Individual>();
        for(Lead l : leadList) {
            individualRecordsToCreate.put(l.Id, new Individual(FirstName = l.FirstName, LastName = l.LastName, Salutation=l.Salutation));
        }
        insert individualRecordsToCreate.values();
        for(Lead l : leadList) {
            l.IndividualId = individualRecordsToCreate.get(l.Id).Id;
        }
        update leadList;
    }
    
    global void finish(Database.BatchableContext BC) {}   
}
```