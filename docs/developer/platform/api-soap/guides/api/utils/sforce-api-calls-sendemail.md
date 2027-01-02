---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62218c844d86d67a476988deaa881fb20ebc1ed5c3c594209763b858f3abc1f0
title: sendEmail()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/utils/sforce-api-calls-sendemail.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-sendemail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65488ab98b0d305a337f46fdd8b878c7a4a21af9a0ccd2a4945234801ac74e14
products:
  - Salesforce Platform
---

# sendEmail()

Immediately sends an email message.

## Syntax

For single email messages:

```java
SendEmailResult = connection.sendEmail(SingleEmailMessage emails[]);

```

For mass email messages:

```java
SendEmailResult = connection.sendEmail(MassEmailMessage emails[]);

```

## Usage

Use this call with Lightning Platform AppExchange applications, custom applications, or other applications outside of Salesforce to send individual and mass email. The email can include all standard email attributes (such as subject line and blind carbon copy address), use Salesforce email templates, and be in plain text or HTML format. You can use Salesforce to track the status of HTML email, including the date the email was sent, first opened, last opened, and the total number of times it was opened. (See “Tracking HTML Email” in Salesforce Help for more information.)

The email address of the logged-in user is inserted in the `From Address` field of the email header. All return email and out-of-office replies go to the logged-in user. If bounce management is enabled and `SingleEmailMessage.targetObjectId` or `MassEmailMessage.targetObjectIds` is set, bounces are processed by Salesforce automatically, and the appropriate records are updated; otherwise, they go to the logged-in user. Bounce management works for contacts and leads only.

**note:** - Single email messages sent with this call count against the sending organization's daily single email limit. When this limit is reached, `sendEmail()` calls using SingleEmailMessage are rejected, and the user receives a [`SINGLE_EMAIL_LIMIT_EXCEEDED`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode) error code. However, single emails sent through the application are allowed.
- Mass email messages sent with this call count against the sending organization's daily mass email limit. When this limit is reached, `sendEmail()` calls using MassEmailMessage are rejected, and the user receives a [`MASS_MAIL_LIMIT_EXCEEDED`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode) error code.
- Starting in API version 35.0, you can enforce or ignore the **Email Opt Out** setting for contacts or leads with the [`optOutPolicy`](#sendemail) field of `SingleEmailMessage`. The `optOutPolicy` field applies to recipients in the To, CC, and BCC lists of the email. By default and in earlier versions, `SingleEmailMessage` ignores the **Email Opt Out** setting of recipients and the email is sent to all recipients. When using `MassEmailMessage`, the **Email Opt Out** setting of the recipients is always enforced—emails aren’t sent to recipients that have opted out and are sent to all other recipients.

SingleEmailMessage has an optional field called `OrgWideEmailAddressId`, an object ID to an [OrgWideEmailAddress](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orgwideemailaddress.htm) object. If `OrgWideEmailAddressId` is set, the OrgWideEmailAddress `DisplayName` field is used in the email header, instead of the logged-in user's `Display Name`. The sending email address in the header is also set to the field defined in OrgWideEmailAddress.`Address`.

**note:** If both the `DisplayName` in an OrgWideEmailAddress and `senderDisplayName` are defined, the user receives a [`DUPLICATE_SENDER_DISPLAY_NAME`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode) error.

## Sample Code—Java

This sample creates an email message and sets its fields, including the To, CC and BCC recipients, subject, and body text. It also sets a recipient to the ID of the logged-in user using the `setTargetObjectId` method, which causes the email to be sent to the email address of the specified user. The sample creates an attachment and sends the email message with the attachment. Finally, it writes a status message or an error message, if any, to the console.



```codesegment
public void doSendEmail() {
   try {
      EmailFileAttachment efa = new EmailFileAttachment();
      byte[] fileBody = new byte[1000000];
      efa.setBody(fileBody);
      efa.setFileName("attachment");
      SingleEmailMessage message = new SingleEmailMessage();
      message.setBccAddresses(new String[] {
         "someone@salesforce.com"
      });
      message.setCcAddresses(new String[] {
         "person1@salesforce.com", "person2@salesforce.com", "003xx00000a1b2cAAC"
      });
      message.setBccSender(true);
      message.setEmailPriority(EmailPriority.High);
      message.setReplyTo("person1@salesforce.com");
      message.setSaveAsActivity(false);
      message.setSubject("This is how you use the " + "sendEmail method.");
      // We can also just use an id for an implicit to address
      GetUserInfoResult guir = connection.getUserInfo();
      message.setTargetObjectId(guir.getUserId());
      message.setUseSignature(true);
      message.setPlainTextBody("This is the humongous body "
            + "of the message.");
      EmailFileAttachment[] efas = { efa };
      message.setFileAttachments(efas);
      message.setToAddresses(new String[] { "person3@salesforce.com" });
      SingleEmailMessage[] messages = { message };
      SendEmailResult[] results = connection.sendEmail(messages);
      if (results[0].isSuccess()) {
         System.out.println("The email was sent successfully.");
      } else {
         System.out.println("The email failed to send: "
               + results[0].getErrors()[0].getMessage());
      }
   } catch (ConnectionException ce) {
      ce.printStackTrace();
   }
}
```

This example shows how to send an email with the opt-out setting enforced. Recipients are specified by their IDs. The `SendEmailOptOutPolicy.FILTER` option causes the email to be sent only to recipients that haven’t opted out from email.



```codesegment
SingleEmailMessage message = new SingleEmailMessage();
// Set recipients to two contact IDs.
// Replace IDs with valid record IDs in your org.
message.setToAddresses(new String[] { "003D000000QDexS", "003D000000QDfW5" });
message.setOptOutPolicy(SendEmailOptOutPolicy.FILTER);
message.setSubject("Opt Out Test Message");
message.setPlainTextBody("This is the message body.");
SingleEmailMessage[] messages = { message };
SendEmailResult[] results = connection.sendEmail(messages);
if (results[0].isSuccess()) {
    System.out.println("The email was sent successfully.");
} else {
    System.out.println("The email failed to send: "
          + results[0].getErrors()[0].getMessage());
}

```

## Sample Code—C

This sample creates an email message and sets its fields, including the To, CC and BCC recipients, subject, and body text. It also sets a recipient to the ID of the logged-in user using the `setTargetObjectId` method, which causes the email to be sent to the email address of the specified user. The sample creates an attachment and sends the email message with the attachment. Finally, it writes a status message or an error message, if any, to the console.



```c_sharp
public void doSendEmail()
{
   try
   {
      EmailFileAttachment efa = new EmailFileAttachment();
      byte[] fileBody = new byte[1000000];
      efa.body = fileBody;
      efa.fileName = "attachment";
      SingleEmailMessage message = new SingleEmailMessage();
      message.setBccAddresses(new String[] {
         "someone@salesforce.com"
      });
      message.setCcAddresses(new String[] {
         "person1@salesforce.com", "person2@salesforce.com", "003xx00000a1b2cAAC"
      });
      message.bccSender = true;
      message.emailPriority = EmailPriority.High;
      message.replyTo = "person1@salesforce.com";
      message.saveAsActivity = false;
      message.subject = "This is how you use the " + "sendEmail method.";
      // We can also just use an id for an implicit to address
      GetUserInfoResult guir = binding.getUserInfo();
      message.targetObjectId = guir.userId;
      message.useSignature = true;
      message.plainTextBody = "This is the humongous body "
            + "of the message.";
      EmailFileAttachment[] efas = { efa };
      message.fileAttachments = efas;
      message.toAddresses = new String[] { "person3@salesforce.com" };
      SingleEmailMessage[] messages = { message };
      SendEmailResult[] results = binding.sendEmail(messages);
      if (results[0].success)
      {
         Console.WriteLine("The email was sent successfully.");
      }
      else
      {
         Console.WriteLine("The email failed to send: "
               + results[0].errors[0].message);
      }
   }
   catch (SoapException e)
   {
      Console.WriteLine("An unexpected error has occurred: " +
                        e.Message + "\n" + e.StackTrace);
   }
}
```

This example shows how to send an email with the opt-out setting enforced. Recipients are specified by their IDs. The `SendEmailOptOutPolicy.FILTER` option causes the email to be sent only to recipients that haven’t opted out from email.



```codesegment
SingleEmailMessage message = new SingleEmailMessage();
// Set recipients to two contact IDs.
// Replace IDs with valid record IDs in your org.
message.toAddresses = new String[] { "003D000000QDexS", "003D000000QDfW5" };
message.optOutPolicy = SendEmailOptOutPolicy.FILTER;
message.subject = "Opt Out Test Message";
message.plainTextBody = "This is the message body.";
SingleEmailMessage[] messages = { message };
SendEmailResult[] results = binding.sendEmail(messages);
if (results[0].success)
{
    Console.WriteLine("The email was sent successfully.");
} else {
    Console.WriteLine("The email failed to send: "
          + results[0].errors[0].message);
}

```

## BaseEmail

This table contains the arguments used in both single and mass email.

**note:** If templates aren’t being used, all email content must be in plain text, HTML, or both.

| Name                | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `bccSender`         | boolean  | Indicates whether the email sender receives a copy of the email that is sent. For a mass mail, the sender is only copied on the first email sent. If the BCC compliance option is set at the organization level, the user can’t add BCC addresses on standard messages. The following error code is returned: `BCC_NOT_ALLOWED_IF_BCC_COMPLIANCE_ENABLED`. Contact your Salesforce representative for information on BCC compliance. |
| `saveAsActivity`    | boolean  | Optional. The default value is `true`, meaning the email is saved as an activity. This argument only applies if the recipient list is based on `targetObjectId` or `targetObjectIds`. If HTML email tracking is enabled for the organization, you can track open rates.                                                                                                                                                              |
| `useSignature`      | boolean  | Indicates whether the email includes an email signature if the user has one configured. The default is `true`, meaning if the user has a signature it is included in the email unless you specify `false`.                                                                                                                                                                                                                           |
| `emailPriority`     | picklist | Optional. The priority of the email.<ul><li>Highest</li><li>High</li><li>Normal</li><li>Low</li><li>Lowest</li></ul>The default is Normal.                                                                                                                                                                                                                                                                                           |
| `replyTo`           | string   | Optional. The email address that receives the message when a recipient replies. This argument can’t be set if you’re using a Visualforce email template that specifies a `replyTo` value.                                                                                                                                                                                                                                            |
| `subject`           | string   | Optional. The email subject line. If you’re using an email template and attempt to override the subject line, an error message is returned.                                                                                                                                                                                                                                                                                          |
| `templateId`        | ID       | The ID of the template to be merged to create this email.                                                                                                                                                                                                                                                                                                                                                                            |
| `senderDisplayName` | string   | Optional. The name that appears on the `From` line of the email. This argument can’t be set if the object associated with a `OrgWideEmailAddressId` for a SingleEmailMessage has defined its `DisplayName` field.                                                                                                                                                                                                                    |

## SingleEmailMessage

The following table contains the arguments single email uses in addition to the base email arguments.

<sfdocstbl><table>

<col>
</col>
<col>
</col>
<col>
</col>
<thead>
  <tr>
    <th>
      Name
    </th>
    <th>
      Type
    </th>
    <th>
      Description
    </th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
      <code>bccAddresses</code>
    </td>
    <td>
      string[]
    </td>
    <td>
      Optional. An array of blind carbon copy (BCC) addresses or object IDs of the contacts, leads, and users you’re sending the email to. This argument is allowed only when a template isn’t used. The maximum size for this field is 4,000 bytes. The maximum total of
      <code>toAddresses</code>
      ,
      <code>ccAddresses</code>
      , and
      <code>bccAddresses</code>
      per email is 150. All recipients in these three fields count against the limit for email sent using Apex or the API.
      <p>
        You can specify opt-out email options with the
        <code>optOutPolicy</code>
        field only for those recipients who were added by their IDs.
      </p>
      <p>
        Email addresses are verified to ensure that they have the correct format and haven’t been marked as bounced.
      </p>
      <p>
        If the BCC COMPLIANCE option is set at the organization level, the user can’t add BCC addresses on standard messages. The following error code is returned:
        <a href="https://developer.salesforce.com/docs/platform/api/guide/sforce_api_calls_concepts_core_data_objects.md#statuscode"><code>BCC_NOT_ALLOWED_IF_BCC_COMPLIANCE_ENABLED</code></a>
        .
      </p>
      <p>
        All emails must have a recipient value in at least one of the following fields:
      </p>
      <ul>
        <li>
          <p>
            <code>toAddresses</code>
          </p>
        </li>
        <li>
          <p>
            <code>ccAddresses</code>
          </p>
        </li>
        <li>
          <p>
            <code>bccAddresses</code>
          </p>
        </li>
        <li>
          <p>
            <code>targetObjectId</code>
          </p>
        </li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>
      <code>ccAddresses</code>
    </td>
    <td>
      string[]
    </td>
    <td>
      Optional. An array of carbon copy (CC) addresses or object IDs of the contacts, leads, and users you’re sending the email to. This argument is allowed only when a template isn’t used. The maximum size for this field is 4,000 bytes. The maximum total of
      <code>toAddresses</code>
      ,
      <code>ccAddresses</code>
      , and
      <code>bccAddresses</code>
      per email is 150. All recipients in these three fields count against the limit for email sent using Apex or the API.
      <p>
        You can specify opt-out email options with the
        <code>optOutPolicy</code>
        field only for those recipients who were added by their IDs.
      </p>
      <p>
        Email addresses are verified to ensure that they have the correct format and haven’t been marked as bounced.
      </p>
      <p>
        All emails must have a recipient value in at least one of these fields.
      </p>
      <ul>
        <li>
          <p>
            <code>toAddresses</code>
          </p>
        </li>
        <li>
          <p>
            <code>ccAddresses</code>
          </p>
        </li>
        <li>
          <p>
            <code>bccAddresses</code>
          </p>
        </li>
        <li>
          <p>
            <code>targetObjectId</code>
          </p>
        </li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>
      <code>charset</code>
    </td>
    <td>
      string
    </td>
    <td>
      Optional. The character set for the email. If this value is null, the user's default value is used. Unavailable if specifying
      <code>templateId</code>
      because the template specifies the character set.
    </td>
  </tr>
  <tr>
    <td>
      <code>documentAttachments</code>
    </td>
    <td>
      ID[]
    </td>
    <td>
      <strong>Deprecated. Use<a href="#sendemail" title="Immediately sends an email message."><code>entityAttachments</code></a>instead.</strong>
      Optional.
      An array listing the ID of each <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_document.htm">Document</a> you want to attach to the email.
    </td>
  </tr>
  <tr>
    <td>
      <code>entityAttachments</code>
    </td>
    <td>
      ID[]
    </td>
    <td>
      Optional. Array of IDs of <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_document.htm">Document</a>, <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentversion.htm">ContentVersion</a>, or <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_attachment.htm">Attachment</a> items to attach to the email.
      <p>
        This field is available in API version 35.0 and later.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>fileAttachments</code>
    </td>
    <td>
      EmailFileAttachment[]
    </td>
    <td>
      Optional.
      An array listing the file names of the binary and text files you want to attach to the email. You can attach multiple files as long as the total size of all attachments doesn’t exceed 20 MB.
    </td>
  </tr>
  <tr>
    <td>
      <code>htmlBody</code>
    </td>
    <td>
      string
    </td>
    <td>
      Optional. The HTML version of the email, specified by the sender. The value is encoded according to the specification associated with the organization.
    </td>
  </tr>
  <tr>
    <td>
      <code>inReplyTo</code>
    </td>
    <td>
      string
    </td>
    <td>
      Optional. The In-Reply-To field of the outgoing email. Identifies the emails to which this one is a reply (parent emails). Contains the parent emails' Message-IDs. See
      <a href="http://www.faqs.org/rfcs/rfc2822.html">RFC2822 - Internet Message Format</a>
      .
    </td>
  </tr>
  <tr>
    <td>
      <code>optOutPolicy</code>
    </td>
    <td>
      SendEmailOptOutPolicy (enumeration of type string)
    </td>
    <td>
      Optional. If you add contact, lead, or person account recipients by ID instead of email address, this field determines the behavior of the <code>sendEmail()</code> call. By default, the opt-out settings for recipients added by their email addresses aren’t checked and those recipients always receive the email. Possible values of the <code>SendEmailOptOutPolicy</code> enumeration are:
      <ul>
        <li>
          <p>
            <code>SEND</code>
            (default)—The email is sent to all recipients. The recipients’
            <code>Email Opt Out</code>
            setting is ignored. The setting Enforce email privacy settings is ignored.
          </p>
        </li>
        <li>
          <p>
            <code>FILTER</code>
            —No email is sent to recipients that have the
            <code>Email Opt Out</code>
            option set. Emails are sent to the other recipients. The setting Enforce email privacy settings is ignored.
          </p>
        </li>
        <li>
          <p>
            <code>REJECT</code>
            —If any of the recipients have the
            <code>Email Opt Out</code>
            option set,
            <code>sendEmail()</code>
            throws an error and no email is sent. The setting Enforce email privacy settings is respected, as are the selections in the data privacy record based on the Individual object. If any of the recipients have Don’t Market, Don’t Process, or Forget This Individual selected,
            <code>sendEmail()</code>
            throws an error and no email is sent.
          </p>
        </li>
      </ul>
      <p>
        The Send Non-Commercial Email permission isn’t respected.
      </p>
      <p>
        This field is available in API version 35.0 and later.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>orgWideEmailAddressId</code>
    </td>
    <td>
      ID
    </td>
    <td>
      Optional. The object ID of the OrgWideEmailAddress associated with the outgoing email. OrgWideEmailAddress.
      <code>DisplayName</code>
      can’t be set if the
      <code>senderDisplayName</code>
      field is already set.
    </td>
  </tr>
  <tr>
    <td>
      <code>plainTextBody</code>
    </td>
    <td>
      string
    </td>
    <td>
      Optional. The text version of the email, specified by the sender.
    </td>
  </tr>
  <tr>
    <td>
      <code>references</code>
    </td>
    <td>
      string
    </td>
    <td>
      Optional. The References field of the outgoing email. Identifies an email thread. Contains the parent emails' Message-ID and References fields and possibly In-Reply-To fields. See
      <a href="http://www.faqs.org/rfcs/rfc2822.html">RFC2822 - Internet Message Format</a>
      .
    </td>
  </tr>
  <tr>
    <td>
      <code>targetObjectId</code>
    </td>
    <td>
      ID
    </td>
    <td>
      Optional. The object ID of the contact, lead, or user the email is sent to. The object ID you enter sets the context and ensures that merge fields in the template contain the correct data
      <p>
        All emails must have a recipient value in at least one of these fields.
      </p>
      <ul>
        <li>
          <p>
            <code>toAddresses</code>
          </p>
        </li>
        <li>
          <p>
            <code>ccAddresses</code>
          </p>
        </li>
        <li>
          <p>
            <code>bccAddresses</code>
          </p>
        </li>
        <li>
          <p>
            <code>targetObjectId</code>
          </p>
        </li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>
      <code>toAddresses</code>
    </td>
    <td>
      string[]
    </td>
    <td>
      Optional. An array of email addresses or object IDs of the contacts, leads, or users you’re sending the email to. This argument is allowed only when a template isn’t used. The maximum size for this field is 4,000 bytes. The maximum total of
      <code>toAddresses</code>
      ,
      <code>ccAddresses</code>
      , and
      <code>bccAddresses</code>
      per email is 150. All recipients in these three fields count against the limit for email sent using Apex or the API.
      <p>
        You can specify opt-out email options with the
        <code>optOutPolicy</code>
        field only for those recipients who were added by their IDs.
      </p>
      <p>
        Email addresses are verified to ensure that they have the correct format and haven’t been marked as bounced.
      </p>
      <p>
        All emails must have a recipient value in at least one of these fields.
      </p>
      <ul>
        <li>
          <p>
            <code>toAddresses</code>
          </p>
        </li>
        <li>
          <p>
            <code>ccAddresses</code>
          </p>
        </li>
        <li>
          <p>
            <code>bccAddresses</code>
          </p>
        </li>
        <li>
          <p>
            <code>targetObjectId</code>
          </p>
        </li>
      </ul>
    </td>
  </tr>
  <tr>
    <td>
      <code>treatBodiesAsTemplate</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      Optional. If set to <code>true</code>, the subject, plain text, and HTML text bodies of the email are treated as template data. The merge fields are resolved using the <a href="https://developer.salesforce.com/docs/platform/api/guide/sforce_api_calls_renderemailtemplate.md" title="Replaces merge fields in text bodies of email templates with values from Salesforce records, even for polymorphic fields. The email template bodies and their corresponding whoId and whatId values are specified in the argument."><code>renderEmailTemplate()</code></a> call. Default is <code>false</code>.
      <p>
        This field is available in API version 35.0 and later.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>treatTargetObjectAsRecipient</code>
    </td>
    <td>
      boolean
    </td>
    <td>
      Optional. If set to <code>true</code>, the <code>targetObjectId</code> (a contact, lead, or user) is the recipient of the email. If set to <code>false</code>, the <code>targetObjectId</code> is supplied as the <code>WhoId</code> field for template rendering but isn’t a recipient of the email. The default is <code>true</code>.
      <p>
        This field is available in API version 35.0 and later. In prior versions, the
        <code>targetObjectId</code>
        is always a recipient of the email.
      </p>
    </td>
  </tr>
  <tr>
    <td>
      <code>whatId</code>
    </td>
    <td>
      ID
    </td>
    <td>
      Optional. If you specify a contact for the
      <code>targetObjectId</code>
      field, you can specify a
      <code>whatId</code>
      as well. This field helps to further ensure that merge fields in the template contain the correct data. The value must be one of the following types:
      <ul>
        <li>
          <p>
            <code>Account</code>
          </p>
        </li>
        <li>
          <p>
            <code>Asset</code>
          </p>
        </li>
        <li>
          <p>
            <code>Campaign</code>
          </p>
        </li>
        <li>
          <p>
            <code>Case</code>
          </p>
        </li>
        <li>
          <p>
            <code>Contract</code>
          </p>
        </li>
        <li>
          <p>
            <code>Opportunity</code>
          </p>
        </li>
        <li>
          <p>
            <code>Order</code>
          </p>
        </li>
        <li>
          <p>
            <code>Product</code>
          </p>
        </li>
        <li>
          <p>
            <code>Solution</code>
          </p>
        </li>
        <li>
          <p>
            <code>Custom</code>
          </p>
        </li>
      </ul>
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

## MassEmailMessage

The following table contains the arguments mass email uses in addition to the base email arguments.

| Name              | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `description`     | string | A value used internally to identify the object in the mass email queue.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `targetObjectIds` | ID[]   | An array of object IDs of the contacts, leads, or users the email is sent to. The object IDs you enter set the context and ensure that merge fields in the template contain the correct data. The objects must be of the same type (either all contacts, all leads, or all users). You can list up to 250 IDs per email. If you specify a value for the `targetObjectIds` field, optionally specify a `whatId` as well to set the email context to a user, contact, or lead. Specifying these IDs ensures that merge fields in the template contain the correct data. |
| `whatIds`         | ID[]   | Optional. If you specify an array of contacts for the `targetObjectIds` field, you can specify an array of `whatIds` as well. Specifying these IDs ensures that merge fields in the template contain the correct data. The values must be one of these types.<ul><li>Contract</li><li>Case</li><li>Opportunity</li><li>Product</li></ul>If you specify `whatIds`, specify one for each `targetObjectId`; otherwise, you receive an [`INVALID_ID_FIELD`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#exceptioncode) error.                                 |

## EmailFileAttachment

The following table contains properties that the EmailFileAttachment uses in the SingleEmailMessage object to specify attachments passed in as part of the request, as opposed to a [Document](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_document.htm) passed in using the `documentAttachments` argument.

| Property      | Type    | Description                                                                                                                                                                                                                       |
| ------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `body`        | base64  | The attachment itself.                                                                                                                                                                                                            |
| `contentType` | string  | Optional. The attachment's Content-Type.                                                                                                                                                                                          |
| `fileName`    | string  | The name of the file to attach.                                                                                                                                                                                                   |
| `inline`      | boolean | Optional. Specifies a Content-Disposition of inline (`true`) or attachment (`false`). In most cases, inline content is displayed to the user when the message is opened. Attachment content requires user action to be displayed. |

## Response

[SendEmailResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-sendemail-emailresult.md)

## Fault

The following API status codes can be returned. Also, `sendEmail()` can return other errors when rendering email templates. See [`renderEmailTemplate()` Faults](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-renderemailtemplate.md#fault).

[`BCC_NOT_ALLOWED_IF_BCC_COMPLIANCE_ENABLED`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`BCC_SELF_NOT_ALLOWED_IF_BCC_COMPLIANCE_ENABLED`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`DUPLICATE_SENDER_DISPLAY_NAME`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`EMAIL_ADDRESS_BOUNCED`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`EMAIL_NOT_PROCESSED_DUE_TO_PRIOR_ERROR`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`EMAIL_OPTED_OUT`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`ERROR_IN_MAILER`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`INSUFFICIENT_ACCESS_ON_CROSS_REFERENCE_ENTITY`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`INVALID_CONTENT_TYPE`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`INVALID_EMAIL_ADDRESS`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`INVALID_ID_FIELD`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#exceptioncode)

[`INVALID_MESSAGE_ID_REFERENCE`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`INVALID_SAVE_AS_ACTIVITY_FLAG`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`LIMIT_EXCEEDED`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#exceptioncode)

[`MALFORMED_ID`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#exceptioncode)

[`MASS_MAIL_LIMIT_EXCEEDED`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`NO_MASS_MAIL_PERMISSION`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`REQUIRED_FIELD_MISSING`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`SINGLE_EMAIL_LIMIT_EXCEEDED`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`TEMPLATE_NOT_ACTIVE`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)

[`UNVERIFIED_SENDER_ADDRESS`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md#statuscode)
