---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e4075ba04a989374136504c37e44cab785f5acc9c39f8959cc9e6aacebf9042
title: Create an Apex Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_an_apex_class.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_an_apex_class.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97afab09537b2bf663a5d7dff79479e002526ee8b89779d39d988fd7a65c3e88
description: Create an Apex class to send an email with attachment to the user who requests insurance proof.
products:
  - Insurance
release: "264"
---
# Create an Apex Class

Create an Apex class to send an email with attachment to the user who requests insurance proof.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>REQUIRED EDITIONS</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and <strong class="uicontrol">Unlimited</strong> editions where Financial Services Cloud license is enabled with FSC Insurance add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
              <strong>USER PERMISSIONS NEEDED</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To set up the Request Insurance Proof service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Industries Service Process, Industry Service Excellence, Omnistudio, Case,
                Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>AND</p>
              <p>FSC Insurance</p>
              <p>AND</p>
              <p>Financial Services Cloud
                Extension OR FSC Sales</p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To use Request Insurance Proof service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Industries Service Process, Industry Service Excellence, Omnistudio, Case,
                Service Catalog Request objects Read, Create, Edit, Delete, View All
                Records</p>
              <p>AND</p>
              <p>FSC Insurance</p>
              <p>AND</p>
              <p>Financial Services Cloud
                Extension OR FSC Sales </p>
              <p>OR</p>
              <p>Financial Services Cloud
                Basic</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Click Setup, and then click **Developer Console**.
2. [Create an Apex class](https://help.salesforce.com/s/articleview?id=platform.ls_create_apex_class_for_apex_action.htm&type=5).
    
    Example: To send an email with attachment to the user who requests insurance proof, use a script like this:
    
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