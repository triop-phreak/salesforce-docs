---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a99fccabf6642d910131308edab2adc77616ebe20799648399e473fe7909efe8
title: Create an Apex Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_an_apex_class.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_an_apex_class.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d5e21dc1f588521d5f0219712becb01e54fd73814817e28f469366a1f2bf935
description: Create an Apex class to send an email with attachment to the user who requests an insurance proof.
products:
  - Financial Services
release: "264"
---
# Create an Apex Class

Create an Apex class to send an email with attachment to the user who requests an insurance proof.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d242186e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d242186e46 ">To activate the Proof of Insurance Omniscript:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d242186e46 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. Click Setup, and then click **Developer Console**.
2. Click **File | New | Apex Class**.
3. Enter a name for the apex class.
4. Add the apex class code.
    
    Here’s a sample apex code for an apex class. This code is used to send an email with attachment to the user who requests an insurance proof.
    
    ```
    /*************************
    * @Class Name:- FSCInsServiceProcessSendEmail
    * @Description:- This apex class contains an invocable method used to send email along with attachment
    **************************/
    global with sharing class FSCInsServiceProcessSendEmail {
    // Method to send email along with attachment and reurns either Success or Failure back to flow output variable
    @InvocableMethod(label='Send Email to user with attachment' description='Sends email to user from apex ')
    public static List<String> sendEmail(List<Requests> request) {
    List<Messaging.SingleEmailMessage> mails = new List<Messaging.SingleEmailMessage>();
    Messaging.SingleEmailMessage mail = new Messaging.SingleEmailMessage();
    List<String> response = new List<String>();
    List<String> sendTo = new List<String> {request[0].sendToEmailId};
    mail.setToAddresses(sendTo);
    mail.setSubject(request[0].emailSubject);
    mail.setHtmlBody(request[0].textTemplate);
    //Fetch attachment id associated to the caseId and append it to email as attachments
    List<Attachment> attList = new List<Attachment> ([SELECT Id, Name FROM Attachment WHERE parentId =: request[0].caseId WITH SECURITY_ENFORCED]);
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
    response.add('Failed to send email');
    }
    return response;
    }
    
    //set of invocable variables which is used to set values from flow
    global class Requests {
    @InvocableVariable(label='Email Body' description='Text template of email body')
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