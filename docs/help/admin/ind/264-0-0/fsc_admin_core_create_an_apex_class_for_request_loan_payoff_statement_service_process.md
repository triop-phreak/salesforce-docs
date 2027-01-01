---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb93246e1d8be260c39f65b3cd62415f966606c319eadcde811f396ab0eaf532
title: Create an Apex Class for Request Loan Payoff Statement Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_an_apex_class_for_request_loan_payoff_statement_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_an_apex_class_for_request_loan_payoff_statement_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d00e1937884cfb9d8a643672a007eeb9cbb3d4df053f81ca5d7cd2ac9c7b871b
description: Create an Apex class to send an email with an attachment to the user who requests for a loan payoff statement.
products:
  - Financial Services
release: "264"
---
# Create an Apex Class for Request Loan Payoff Statement Service Process

Create an Apex class to send an email with an attachment to the user who requests for a loan payoff statement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d366085e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d366085e58 ">To create an Apex Class :</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d366085e58 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. Click Setup, and then click **Developer Console**.
2. [Create an Apex class](https://help.salesforce.com/s/articleView?id=platform.ls_create_apex_class_for_apex_action.htm&type=5&language=en_US).
    
    Example: To send an email with an attachment to the user who requests for a loan payoff statement, use a script such as:
    
    ```
    global with sharing class FSCServiceProcessSendEmail { 
        // Method to send email along with attachment and reurns either Success or Failure back to flow output variable
        @InvocableMethod(label='Send Email to user on case creation' description='Sends email to user from apex ') 
        public static List<String> sendEmail(List<Requests> request) {
            List<Messaging.SingleEmailMessage> mails = new List<Messaging.SingleEmailMessage>();
            Messaging.SingleEmailMessage mail = new Messaging.SingleEmailMessage();
            List<String> response =  new List<String>();
            List<String> sendTo = new List<String> {request[0].sendToEmailId};
            mail.setToAddresses(sendTo);
            mail.setSubject(request[0].emailSubject);
            mail.setHtmlBody(request[0].textTemplate);
            //Fetch attachment id associated to the caseId and append it to email as attachments
            List<Attachment> attList = new List<Attachment> ([SELECT Id, Name FROM Attachment WHERE parentId =: request[0].caseId WITH USER_MODE]);
            if (attList.size() > 0) {
                List<String> attachmentIds = new List<String> {attList[0].Id};
                mail.setEntityAttachments(attachmentIds);
            }
            // Add email to the master list
            mails.add(mail);
            //Send all emails in the master list
            Messaging.SendEmailResult[] results = Messaging.sendEmail(mails);
            if (results[0].success) {
                response.add('Success');
            } else {
                response.add('Failure');
            }
            return response;
        }
        
        //set of invocable variables which is used to set values from flow  
        global class Requests {
            @InvocableVariable(label='Text Template' description='Text template of email body')
            global String textTemplate;
            @InvocableVariable(label='Send To Email Id' description='Email id of recipient')
            global String sendToEmailId;
            @InvocableVariable(label='CaseId' description='Case Id associated with attachment')
            global String caseId; 
            @InvocableVariable(label='Email Subject' description='Email subject')
            global String emailSubject;   
        }
    }
    ```