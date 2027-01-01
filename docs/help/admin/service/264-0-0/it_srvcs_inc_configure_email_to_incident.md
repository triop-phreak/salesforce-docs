---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 005f4643b4f0383b552d74aa65dabe53916e568ad3b0fd1acf0f0673624bfef7
title: Configure Email-to-Incident for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_inc_configure_email_to_incident.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_inc_configure_email_to_incident.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d2648756d8105d8874a9017133d0839beba999edd418ec7c949da1ed72348bc
description: Automatically convert incoming emails into new incident records, manage threaded email conversations, and send email responses directly from the incident record. Configure how incoming email content is rendered, which senders are accepted, and how processing errors are handled.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Configure Email-to-Incident for IT Services

Automatically convert incoming emails into new incident records, manage threaded email conversations, and send email responses directly from the incident record. Configure how incoming email content is rendered, which senders are accepted, and how processing errors are handled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102134e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102134e72 ">To set up Email-to-Incident:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102134e72 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_important.png)

Important When you turn on Incident Management, Email-to-Incident is automatically enabled and you can’t disable it. However, you can update its settings.

Use Email-to-Incident to capture incoming email requests as incidents and automatically associate related email replies with the original incident, creating a single conversation thread. Service reps and employees can view incoming and outgoing email conversations in the incident feed and send email responses directly from the incident record. Use the settings on this page to control how email content is rendered on the incident, which senders your org accepts email from, and what happens when an email can't be processed.

1. From Salesforce Go, go to **Incident Management**.
2. In the Turn On Incident Management section, next to Turn on Email to Incident, click **Review**.
3. Click **Edit**.
4. Select any of these additional settings, if needed:
    
     
    | Setting | Description |
    | --- | --- |
    | Enable Email-to-Incident with AI | Uses LLM models to extract the subject, description, impact, and urgency from the email. |
    | Save Email to Incident Attachments as Salesforce files | Saves each attachment as a Salesforce file on the incident record. |
    | Delete Duplicate Email Attachments | Links each duplicate email attachment only once to the incident. |
    | Display HTML email in incidents | Renders the HTML from an incoming email, such as tables, lists, and inline styling, in the incident. Images that are embedded in the email appear in the conversation thread instead of as separate download links. |
    | Enable rich text for incident descriptions | Keeps the formatting from the email body in the incident description instead of converting it to plain text. |
    | Save unfinished replies as drafts | Saves an email reply that a fulfiller hasn’t sent yet so that they can resume it later. Drafts are saved every 30 seconds and persist across sessions. |
    | Notify external senders about processing errors | Sends a bounce email to the sender and to the admin when an incoming email can’t be processed. |
    | Place user signature above the latest email | Adds the fulfiller’s signature directly after their reply instead of at the bottom of the entire email thread. |
5. Specify values for these fields:
    
     
    | Field | Description |
    | --- | --- |
    | Unauthorized sender action | Determines what happens to an email that arrives from a domain or address that isn’t allowed. Select Bounce message to send a failure notification to the sender, or Discard message to delete the email without notifying the sender. |
    | Email rate limit exceeded action | Determines what happens to an email that arrives after your org reaches its daily limit for incoming email. Select Bounce message to send a failure notification to the sender, or Discard message to delete the email without notifying the sender. |
    | Default incident owner | Sets the queue that receives an incident when none of your active assignment rules match it. Use this queue so that an incident created from an email is never left unassigned. |
    
    To accept email only from senders that you approve, add the allowed domains and email addresses. If you don’t add any allowed domains, email from all domains is accepted.
    
    Incidents created from email are evaluated against the active assignment rule for the Incident object. See [Set a Default Assignment Rule for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_set_a_default_assignment_rule_for_it_services.htm&release=264.0.0&type=5 "Set a default assignment rule for an object so matching records are routed using the selected assignment rule. You can create multiple assignment rules for an object, but only one assignment rule can be active at a time for an object.").
6. In the Routing Address Details field table, click **New**.
7. Enter a display name and routing email address for the routing configuration.
    
    The routing email address is the email address that users will send emails to.
8. Verify the routing email address.
    
    Salesforce sends a verification email to the address. The routing address can’t receive email until it’s verified.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)
    
    Note You can’t use the same email address for both Email-to-Case and Email-to-Incident. If the address is already used for Email-to-Case, enter a different one.
9. To start replies from a standard format, select a default email template for the routing address.
    
    Use a template that includes incident merge fields, such as the incident number and subject, so that fulfillers don’t enter these details manually. Fulfillers can change or replace the template when they compose a reply.
10. In the Incident Details section, set default values for **Impact** and **Urgency** to High, Medium, or Low.
11. Save your changes.

Email-to-Incident then handles incoming email automatically:

- Each incoming email is evaluated so that the same email doesn’t create a second incident. A reply to an existing conversation is added to the original incident instead.
- If an email can’t be processed because of a temporary error, it’s retried before it’s treated as a failure.
- If your external email provider is unavailable, Salesforce mail servers receive the email so that incoming incident data isn’t lost.