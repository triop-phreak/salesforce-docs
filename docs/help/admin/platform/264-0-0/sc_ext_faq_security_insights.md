---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e14b99b43696bb8b36494c8e83ec0b5210564a7393068745f9f4f3b67e5a827
title: Troubleshooting Security Insights in Security Center Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sc_ext_faq_security_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sc_ext_faq_security_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0981476cac15951f7bfad3b80fe3af15eb023dbdebc6ea73b5302cb4d9e99d2f
description: If you have issues with Security Insights in the Security Center Extension, there are some troubleshooting tips that can sometimes help.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Troubleshooting Security Insights in Security Center Extension

If you have issues with Security Insights in the Security Center Extension, there are some troubleshooting tips that can sometimes help.

## After running a Security Insights job and refreshing the browser, the button doesn't show a running job

This is typically due to failed Run Dates on past jobs from an earlier version. To get these corrected, execute anonymous Apex code:

```
List<revcult__Security_Insights_Refresh__c> refreshes = new List<revcult__Security_Insights_Refresh__c>(); for(revcult__Security_Insights_Refresh__c refresh : [select id, revcult__Run_Date__c, CreatedDate, name, revcult__Status__c from revcult__Security_Insights_Refresh__c order by CreatedDate]) if(refresh.revcult__Run_Date__c == null) { refresh.revcult__Run_Date__c = refresh.CreatedDate; refreshes.add(refresh); } update refreshes;
      
```

For more information on executing anonymous Apex code, review the Salesforce documentation.

## Remove All Files in a Dev Org from Security Insights Jobs

The files can be removed by executing anonymous Apex code. Use the following:

```
delete [SELECT Id FROM ContentDocument WHERE Title LIKE '%rawResults%' OR Title IN('linkMap.txt', 'monitoring.txt', 'monitoringScore.txt', 'authentication.txt', 'authenticationScore.txt', 'authorization.txt', 'authorizationScore.txt', 'dataLossPrevention.txt', 'dataLossPreventionScore.txt', 'dataProtection.txt', 'dataProtectionScore.txt', 'dismissedComponents.txt', 'integration.txt', 'integrationScore.txt')];
      
```

For more information on executing anonymous Apex code, review the Salesforce documentation.

## Email Isn't Sent After A Security Insights Job

- Check the Spam folder.
- For a progress report email, two SI jobs must be run before an email is sent.
- There may be an error preventing the email from being sent. An error can occur even if the job finishes and results are shown in the UI. The most common error is the Salesforce daily email limit.

## Security Insights Jobs Become “Stuck” for Org That Has WithSecure Installed

WithSecure configurations used to cause Security Insights jobs to become stuck on the “Exploring High Risk Object Access” step. The Secure team worked with the developers of WithSecure and resolved this issue with the 23.2 build of Secure. If an Org is running an older version and encountering this issue, update the version of Secure.

## Stored Events Still Appear In Untracked Event Types

Secure doesn't count an event as tracked unless there's data within the table. Even if the option is selected, the stored event isn't removed from the insight.