---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a074b250b0d332fd732221d3ee5f0ad4076a2c56ee7df3bc979bafede4bfbf05
title: Sample Process.Plugin Implementation for Lead Conversion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/process/apex-process-plugin-example-lead-convert.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-process-plugin-example-lead-convert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b500af4c9806a94a5846fc268610dfb7c70c1a2afa159c293fab724d1caffcf9
products:
  - Salesforce Platform
---



# Sample Process.Plugin Implementation for Lead Conversion

In this example, an Apex class implements the `Process.Plugin` interface and converts a lead into an account, contact, and optionally, an opportunity. Test methods for the plug-in are also included. This implementation can be called from a flow via a legacy Apex action.

**tip:** We recommend using the `@InvocableMethod` annotation instead of the `Process.Plugin` interface.

-   The interface doesn’t support Blob, Collection, and sObject, data types, and it doesn’t support bulk operations. After you implement the interface on a class, the class can be referenced only from flows.
-   The annotation supports all data types and bulk operations. After you implement the annotation on a class, the class can be referenced from flows, processes, and the Custom Invocable Actions REST API endpoint.
-   Legacy Apex actions aren’t supported in auto-layout in Flow Builder. Legacy Apex actions are only available to be added in free-form in Flow Builder. Existing actions can be edited in both auto-layout and free-form mode.
-   You can customize how invocable actions created with `@InvocableMethod` appear in Flow Builder by using the InvocableActionExtension metadata file. Control parameter order, add picklists, create custom headers, and build partial custom property editors.



```apex
// Converts a lead as an action in a flow.
global with sharing class VWFConvertLead implements Process.Plugin {
    // This method runs when called by a flow's legacy Apex action.
    global Process.PluginResult invoke(
        Process.PluginRequest request) {

        // Set up variables to store input parameters from
        // the flow.
        String leadID = (String) request.inputParameters.get(
            'LeadID');
        String contactID = (String)
            request.inputParameters.get('ContactID');
        String accountID = (String)
            request.inputParameters.get('AccountID');
        String convertedStatus = (String)
            request.inputParameters.get('ConvertedStatus');
        Boolean overWriteLeadSource = (Boolean)
            request.inputParameters.get('OverwriteLeadSource');
        Boolean createOpportunity = (Boolean)
            request.inputParameters.get('CreateOpportunity');
        String opportunityName = (String)
            request.inputParameters.get('ContactID');
        Boolean sendEmailToOwner = (Boolean)
            request.inputParameters.get('SendEmailToOwner');

        // Set the default handling for booleans.
        if (overWriteLeadSource == null)
            overWriteLeadSource = false;
        if (createOpportunity == null)
            createOpportunity = true;
        if (sendEmailToOwner == null)
            sendEmailToOwner = false;

        // Convert the lead by passing it to a helper method.
        Map<String,Object> result = new Map<String,Object>();
        result = convertLead(leadID, contactID, accountID,
            convertedStatus, overWriteLeadSource,
            createOpportunity, opportunityName,
            sendEmailToOwner);

        return new Process.PluginResult(result);
    }

    // This method describes the plug-in and its inputs from
    // and outputs to the flow.
    // Implementing this method makes the class available
    // in Flow Builder as a legacy Apex action.
    global Process.PluginDescribeResult describe() {
        // Set up plugin metadata
        Process.PluginDescribeResult result = new
            Process.PluginDescribeResult();
        result.description =
            'The LeadConvert Flow Plug-in converts a lead into ' +
            'an account, a contact, and ' +
            '(optionally)an opportunity.';
        result.tag = 'Lead Management';

        // Create a list that stores both mandatory and optional
        // input parameters from the flow.
        // NOTE: Only primitive types (STRING, NUMBER, etc.) are
        // supported. Collections aren't supported.
        result.inputParameters = new
            List<Process.PluginDescribeResult.InputParameter>{
            // Lead ID (mandatory)
            new Process.PluginDescribeResult.InputParameter(
                'LeadID',
                Process.PluginDescribeResult.ParameterType.STRING,
                true),
            // Account Id (optional)
            new Process.PluginDescribeResult.InputParameter(
                'AccountID',
                Process.PluginDescribeResult.ParameterType.STRING,
                false),
            // Contact ID (optional)
            new Process.PluginDescribeResult.InputParameter(
                'ContactID',
                Process.PluginDescribeResult.ParameterType.STRING,
                false),
            // Status to use once converted
            new Process.PluginDescribeResult.InputParameter(
                'ConvertedStatus',
                Process.PluginDescribeResult.ParameterType.STRING,
                true),
            new Process.PluginDescribeResult.InputParameter(
                'OpportunityName',
                Process.PluginDescribeResult.ParameterType.STRING,
                false),
            new Process.PluginDescribeResult.InputParameter(
                'OverwriteLeadSource',
                Process.PluginDescribeResult.ParameterType.BOOLEAN,
                false),
            new Process.PluginDescribeResult.InputParameter(
                'CreateOpportunity',
                Process.PluginDescribeResult.ParameterType.BOOLEAN,
                false),
            new Process.PluginDescribeResult.InputParameter(
                'SendEmailToOwner',
                Process.PluginDescribeResult.ParameterType.BOOLEAN,
                false)
        };

        // Create a list that stores output parameters sent
        // to the flow.
        result.outputParameters = new List<
            Process.PluginDescribeResult.OutputParameter>{
            // Account ID of the converted lead
            new Process.PluginDescribeResult.OutputParameter(
                'AccountID',
                Process.PluginDescribeResult.ParameterType.STRING),
            // Contact ID of the converted lead
            new Process.PluginDescribeResult.OutputParameter(
                'ContactID',
                Process.PluginDescribeResult.ParameterType.STRING),
            // Opportunity ID of the converted lead
            new Process.PluginDescribeResult.OutputParameter(
                'OpportunityID',
                Process.PluginDescribeResult.ParameterType.STRING)
        };

        return result;
    }

    /**
     * Implementation of the LeadConvert plug-in.
     * Converts a given lead with several options:
     * leadID - ID of the lead to convert
     * contactID -
     * accountID - ID of the Account to attach the converted
     *  Lead/Contact/Opportunity to.
     * convertedStatus -
     * overWriteLeadSource -
     * createOpportunity - true if you want to create a new
     *  Opportunity upon conversion
     * opportunityName - Name of the new Opportunity.
     * sendEmailtoOwner - true if you are changing owners upon
     *  conversion and want to notify the new Opportunity owner.
     *
     * returns: a Map with the following output:
     * AccountID - ID of the Account created or attached
     *  to upon conversion.
     * ContactID - ID of the Contact created or attached
     *  to upon conversion.
     * OpportunityID - ID of the Opportunity created
     *  upon conversion.
     */
    public Map<String,String> convertLead (
                               String leadID,
                               String contactID,
                               String accountID,
                               String convertedStatus,
                               Boolean overWriteLeadSource,
                               Boolean createOpportunity,
                               String opportunityName,
                               Boolean sendEmailToOwner
        ) {
        Map<String,String> result = new Map<String,String>();

        if (leadId == null) throw new ConvertLeadPluginException(
            'Lead Id cannot be null');

        // check for multiple leads with the same ID
        Lead[] leads = [Select Id, FirstName, LastName, Company
            From Lead where Id = :leadID WITH USER_MODE];
        if (leads.size() > 0) {
            Lead l = leads[0];
            // CheckAccount = true, checkContact = false
            if (accountID == null && l.Company != null) {
                Account[] accounts = [Select Id, Name FROM Account
                    where Name = :l.Company WITH USER_MODE LIMIT 1];
                if (accounts.size() > 0) {
                    accountId = accounts[0].id;
                }
            }

            // Perform the lead conversion.
            Database.LeadConvert lc = new Database.LeadConvert();
            lc.setLeadId(leadID);
            lc.setOverwriteLeadSource(overWriteLeadSource);
            lc.setDoNotCreateOpportunity(!createOpportunity);
            lc.setConvertedStatus(convertedStatus);
            if (sendEmailToOwner != null) lc.setSendNotificationEmail(
                sendEmailToOwner);
            if (accountId != null && accountId.length() > 0)
                lc.setAccountId(accountId);
            if (contactId != null && contactId.length() > 0)
                lc.setContactId(contactId);
            if (createOpportunity) {
                lc.setOpportunityName(opportunityName);
            }

            Database.LeadConvertResult lcr = Database.convertLead(
                lc, true, AccessLevel.USER_MODE);
            if (lcr.isSuccess()) {
                result.put('AccountID', lcr.getAccountId());
                result.put('ContactID', lcr.getContactId());
                if (createOpportunity) {
                    result.put('OpportunityID',
                        lcr.getOpportunityId());
                }
            } else {
                String error = lcr.getErrors()[0].getMessage();
                throw new ConvertLeadPluginException(error);
            }
        } else {
            throw new ConvertLeadPluginException(
                'No leads found with Id : "' + leadId + '"');
        }
        return result;
    }

    // Utility exception class
    public with sharing class ConvertLeadPluginException extends Exception {}
}
```



```apex
// Test class for the lead convert Apex plug-in.
@IsTest
private with sharing class VWFConvertLeadTest {
    @IsTest
    static void basicTest() {
        // Create test lead
        Lead testLead = new Lead(
           Company='Test Lead',FirstName='John',LastName='Doe');
        insert as user testLead;

        LeadStatus convertStatus =
           [Select Id, MasterLabel from LeadStatus
           WHERE IsConverted=true WITH USER_MODE LIMIT 1];

        // Create test conversion
        VWFConvertLead aLeadPlugin = new VWFConvertLead();
        Map<String,Object> inputParams = new Map<String,Object>();
        Map<String,Object> outputParams = new Map<String,Object>();

        inputParams.put('LeadID',testLead.ID);
        inputParams.put('ConvertedStatus',
           convertStatus.MasterLabel);

        Process.PluginRequest request = new
           Process.PluginRequest(inputParams);
        Process.PluginResult result;
        result = aLeadPlugin.invoke(request);

        Lead aLead = [select name, id, isConverted
                       from Lead where id = :testLead.ID WITH USER_MODE];
        Assert.isTrue(aLead.isConverted);

    }

     /*
      * This tests lead conversion with
      * the Account ID specified.
      */
    @IsTest
    static void basicTestwithAccount() {

        // Create test lead
        Lead testLead = new Lead(
            Company='Test Lead',FirstName='John',LastName='Doe');
        insert as user testLead;

        Account testAccount = new Account(name='Test Account');
        insert as user testAccount;

           // System.debug('ACCOUNT BEFORE' + testAccount.ID);

        LeadStatus convertStatus = [SELECT Id, MasterLabel
                    FROM LeadStatus WHERE IsConverted=true WITH USER_MODE LIMIT 1];

        // Create test conversion
        VWFConvertLead aLeadPlugin = new VWFConvertLead();
        Map<String,Object> inputParams = new Map<String,Object>();
        Map<String,Object> outputParams = new Map<String,Object>();

        inputParams.put('LeadID',testLead.ID);
        inputParams.put('AccountID',testAccount.ID);
        inputParams.put('ConvertedStatus',
            convertStatus.MasterLabel);

        Process.PluginRequest request = new
            Process.PluginRequest(inputParams);
        Process.PluginResult result;
        result = aLeadPlugin.invoke(request);

        Lead aLead =
            [SELECT name, id, isConverted, convertedAccountID
             FROM Lead WHERE id = :testLead.ID WITH USER_MODE];
        Assert.isTrue(aLead.isConverted);
        //System.debug('ACCOUNT AFTER' + aLead.convertedAccountID);
        Assert.areEqual(testAccount.ID, aLead.convertedAccountID);
    }

    /*
     * This tests lead conversion with the Account ID specified.
    */
    @IsTest
    static void basicTestwithAccounts() {

        // Create test lead
        Lead testLead = new Lead(
            Company='Test Lead',FirstName='John',LastName='Doe');
        insert as user testLead;

        Account testAccount1 = new Account(name='Test Lead');
        insert as user testAccount1;
        Account testAccount2 = new Account(name='Test Lead');
        insert as user testAccount2;

           // System.debug('ACCOUNT BEFORE' + testAccount.ID);

        LeadStatus convertStatus = [SELECT Id, MasterLabel
            FROM LeadStatus WHERE IsConverted=true WITH USER_MODE LIMIT 1];

        // Create test conversion
        VWFConvertLead aLeadPlugin = new VWFConvertLead();
        Map<String,Object> inputParams = new Map<String,Object>();
        Map<String,Object> outputParams = new Map<String,Object>();

        inputParams.put('LeadID',testLead.ID);
        inputParams.put('ConvertedStatus',
            convertStatus.MasterLabel);

        Process.PluginRequest request = new
            Process.PluginRequest(inputParams);
        Process.PluginResult result;
        result = aLeadPlugin.invoke(request);

        Lead aLead =
            [SELECT name, id, isConverted, convertedAccountID
            FROM Lead WHERE id = :testLead.ID WITH USER_MODE];
        Assert.isTrue(aLead.isConverted);
    }


     /*
      * -ve Test
      */
    @IsTest
    static void errorTest() {

        // Create test lead
        // Lead testLead = new Lead(Company='Test Lead',
        //   FirstName='John',LastName='Doe');
        LeadStatus convertStatus = [SELECT Id, MasterLabel
            FROM LeadStatus WHERE IsConverted=true WITH USER_MODE LIMIT 1];

        // Create test conversion
        VWFConvertLead aLeadPlugin = new VWFConvertLead();
        Map<String,Object> inputParams = new Map<String,Object>();
        Map<String,Object> outputParams = new Map<String,Object>();
        inputParams.put('LeadID','00Q7XXXXxxxxxxx');
        inputParams.put('ConvertedStatus',convertStatus.MasterLabel);

        Process.PluginRequest request = new
            Process.PluginRequest(inputParams);
        Process.PluginResult result;
        try {
            result = aLeadPlugin.invoke(request);
        }
        catch (Exception e) {
          System.debug('EXCEPTION' + e);
          Assert.areEqual(1,1);
        }

    }


     /*
      * This tests the describe() method
      */
    @IsTest
    static void describeTest() {

        VWFConvertLead aLeadPlugin =
            new VWFConvertLead();
        Process.PluginDescribeResult result =
            aLeadPlugin.describe();

        Assert.areEqual(
            8, result.inputParameters.size());
        Assert.areEqual(
            3, result.OutputParameters.size());

     }

}
```
