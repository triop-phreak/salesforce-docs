---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0667937e6a31c81bb6bd436011f2fada09e032acc9a94b660bd3a64da19f68a
title: Quick Send Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_set_up_quick_send.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_set_up_quick_send.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89644e416582ffd883865a439810711ea9284a0497f70e9527c51ac3ed194b33
description: Quick Send messages enable your business users to rapidly send a single, personalized Marketing Cloud Engagement email or SMS message to contacts, leads, and person accounts from throughout the Salesforce platform.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Quick Send Messages

Quick Send messages enable your business users to rapidly send a single, personalized Marketing Cloud Engagement email or SMS message to contacts, leads, and person accounts from throughout the Salesforce platform.

There are two types of Quick Send workflows:

1. Audience First: Users select the audience they want to target first. Then they search for the email or SMS message that they want to send.
2. Content First: Users select the email or SMS message they want to send first. Then they select the audience to target.

Each of the following workflows has different audience size considerations. And each is designed to help users quickly send content depending on where they are on the platform.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note We recommend that customers attempt no more than 10,000 sends per minute (600,000 sends per hour) across all users. One send equates to an injection onto the journey. This volume is rarely seen. If you believe your users as a whole have the potential to exceed this volume, talk to your account team.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.599708879184863%">
          <col style="width:16.302765647743815%">
          <col style="width:28.238719068413392%">
          <col style="width:30.858806404657933%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18324e60">Workflow Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18324e63">Workflow Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18324e66">When Would You Use this Workflow?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18324e69">Use Case Examples</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Workflow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e60 ">Quick Send from Contacts, Leads, and Person Accounts</td>

            <td data-label="Workflow Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e63 ">Audience</td>

            <td data-label="When Would You Use this Workflow?" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e66 ">Send a message to one individual from a contact, lead, or person account
              record.</td>

            <td data-label="Use Case Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e69 "><strong>Meeting Follow-up:</strong>A Cumulus financial advisor had a 1:1 meeting
              discussing future investment options. The advisor has the client's contact record
              open and follows up directly, sending a pre-built white paper that discusses 401k vs
              IRAs.</td>

          </tr>
          <tr class="">
            <td data-label="Workflow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e60 ">DM Approval Mode</td>

            <td data-label="Workflow Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e63 ">Audience</td>

            <td data-label="When Would You Use this Workflow?" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e66 ">To select the override mode for these approvals.</td>

            <td data-label="Use Case Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e69 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Workflow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e60 ">DM Manual Approval Threshold</td>

            <td data-label="Workflow Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e63 ">Audience</td>

            <td data-label="When Would You Use this Workflow?" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e66 ">To set an audience threshold if an approval override is set.</td>

            <td data-label="Use Case Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e69 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Workflow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e60 ">Quick Send from Contacts, Leads, and Person Accounts</td>

            <td data-label="Workflow Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e63 ">Audience</td>

            <td data-label="When Would You Use this Workflow?" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e66 ">Send a message to one individual from a contact, lead, or person account
              record.</td>

            <td data-label="Use Case Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e69 "><strong>Meeting Follow-up:</strong>A Cumulus financial advisor had a 1:1 meeting
              discussing future investment options. The advisor has the client's contact record
              open and follows up directly, sending a pre-built white paper that discusses 401k vs
              IRAs.</td>

          </tr>
          <tr class="">
            <td data-label="Workflow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e60 ">Quick Send from List Views</td>

            <td data-label="Workflow Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e63 ">Audience</td>

            <td data-label="When Would You Use this Workflow?" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e66 ">
              <p>Send a message to 1 through 75 individuals from a standard or custom list
                view.</p>
              <p style="margin-bottom:0;">This workflow isn’t available in Experience Cloud experiences. We
                recommend Bulk Send for sending to list views.</p>
            </td>

            <td data-label="Use Case Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e69 "><strong>Market Update to High-Touch Clients:</strong>A Cumulus financial advisor uses a
              market update template to inform high-touch clients of significant market changes.
              The advisor navigates to a pre-built list view (must be fewer than 75 results),
              selects the template, and sends.</td>

          </tr>
          <tr class="">
            <td data-label="Workflow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e60 ">Quick Send from Cases</td>

            <td data-label="Workflow Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e63 ">Audience</td>

            <td data-label="When Would You Use this Workflow?" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e66 ">Send a message to the primary contact, lead, or person account on a case from a
              case record.</td>

            <td data-label="Use Case Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e69 "><strong>Requests for Service:</strong>Northern Trail Outfitters (NTO) uses cases in
              Service Cloud to manage inbound requests for product inquiries and support. Service
              reps, who spend most of their day on cases, can reply to inquiries using a pre-built
              template that includes inventory options and an interactive survey directly from the
              case objects. All sends are logged on the case for future reference.</td>

          </tr>
          <tr class="">
            <td data-label="Workflow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e60 ">Quick Send from Opportunities</td>

            <td data-label="Workflow Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e63 ">Audience</td>

            <td data-label="When Would You Use this Workflow?" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e66 ">Send a message to a contact associated with an opportunity from an opportunity
              record.</td>

            <td data-label="Use Case Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e69 "><strong>Information in an Open Deal Cycle:</strong>Cumulus financial advisors use
              opportunities to manage selling cycles. They’re able to send messages with product
              and service offerings, surveys, appointment scheduling, and more from the context of
              the opportunity. All sends are logged on the opportunity for future
              reference.</td>

          </tr>
          <tr class="">
            <td data-label="Workflow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e60 ">Single Quick Send from Quick Send Messages</td>

            <td data-label="Workflow Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e63 ">Content</td>

            <td data-label="When Would You Use this Workflow?" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e66 ">Send a message to one individual from a Quick Send message record.</td>

            <td data-label="Use Case Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e69 "><strong>Meeting Follow-up:</strong>A Cumulus financial advisor had a 1:1 meeting
              discussing future investment options. The advisor remembers seeing a new shared
              template called Investing After COVID-19 earlier that week. The advisor navigates to
              the content marketplace, selects New, finds the template, and sends it to the
              client.</td>

          </tr>
          <tr class="">
            <td data-label="Workflow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e60 ">Bulk Quick Send from Quick Send Messages</td>

            <td data-label="Workflow Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e63 ">Content</td>

            <td data-label="When Would You Use this Workflow?" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e66 ">Send a message to 1 through 100,000 individuals from a Quick Send message
              record.</td>

            <td data-label="Use Case Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e69 "><strong>Happy Holidays!</strong>A Cumulus financial advisor has 10,000 clients and wants
              to send a simple holiday card. The advisor decides that a simple thinking of you
              note is enough for all clients. The advisor can type the note one time for all
              10,000 clients. Cumulus uses Quick Sends to manage this workflow because their reps
              like how simple it’s to find and send assets. However, they can also use Bulk
              Campaign Sends to tie this activity to ROI (Campaign Influence), or if the total
              audience is greater than 100,000. </td>

          </tr>
          <tr class="">
            <td data-label="Workflow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e60 ">Bulk Send from List Views</td>

            <td data-label="Workflow Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e63 ">Audience</td>

            <td data-label="When Would You Use this Workflow?" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e66 ">Send a message to 1 through 100,000 individuals from a standard or custom
              contact, lead, or person account list view.</td>

            <td data-label="Use Case Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e69 "><strong>Market Update to High-Touch Clients:</strong>A Cumulus financial advisor uses a
              market update template to inform high-touch clients of significant market changes.
              The advisor navigates to a pre-built list view (must be fewer than 100,000 results),
              selects the template, and sends.</td>

          </tr>
        </tbody>
      </table>

Each Quick Send message you enable with Distributed Marketing gets represented as a record on the Quick Send message custom object. This object behaves like a standard object, so you can add or remove fields to help bring important information to the surface for your users. You can also apply sharing rules to control the content that individual users see.

All Quick Send messages use Marketing Cloud Engagement Journeys with a single email or SMS message activity for sending.

When setting up Quick Send, keep these considerations in mind.

- You can’t send to the Recently Viewed list view.
- You can’t send to a list view or opportunity record in Experience Cloud.
- You can’t send to business accounts.
- To control the individual Quick Send messages users can access and send, create sharing rules.
- If person accounts are enabled, the record appears in the Contact list view and the Account list view.

When setting up Quick Send, keep these scale considerations in mind to tell your users:

- Don’t schedule more than a single Bulk Send for the same time.
- Don’t schedule more than 50 unique Segmented Sends for the same time.
- Don’t schedule Segmented and Bulk Sends for the same time.

Use this table to review which features are available in quick send workflows.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.315789473684216%">
          <col style="width:12.918660287081341%">
          <col style="width:12.320574162679428%">
          <col style="width:12.200956937799043%">
          <col style="width:12.08133971291866%">
          <col style="width:12.200956937799043%">
          <col style="width:11.961722488038278%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18324e317">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18324e320">Contact/Lead/Person Account</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18324e323">List Views</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18324e326">Cases</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18324e329">Opportunities</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18324e333">Single Quick Send From Message Record</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18324e336">Bulk Send Quick Send From Message Record</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e317 "><strong>Sending: </strong>Send to contact, lead, or person accounts</td>

            <td data-label="Contact/Lead/Person Account" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e320 ">
              <p>Yes, maximum one recipient.</p>
              <p style="margin-bottom:0;">You can limit the total number of messages
                sent using the Frequency Cap defined in Distributed Marketing
                Administration.</p>
            </td>

            <td data-label="List Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e323 ">
              <p>Yes, maximum 75 recipients.</p>
              <p style="margin-bottom:0;">You can limit the total number of messages
                sent using the Frequency Cap defined in Distributed Marketing
                Administration.</p>
            </td>

            <td data-label="Cases" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e326 ">
              <p>Yes, maximum one recipient related to the case.</p>
              <p style="margin-bottom:0;">You can limit the total
                number of messages sent using the Frequency Cap defined in Distributed Marketing
                Administration.</p>
            </td>

            <td data-label="Opportunities" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e329 ">
              <p>Yes, maximum one recipient related to the opportunity.</p>
              <p style="margin-bottom:0;">You can limit the
                total number of messages sent using the Frequency Cap defined in Distributed
                Marketing Administration.</p>
            </td>

            <td data-label="Single Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e333 ">
              <p>Yes, maximum one recipient.</p>
              <p style="margin-bottom:0;">You can limit the total number of messages sent
                using the Frequency Cap defined in Distributed Marketing
                Administration.</p>
            </td>

            <td data-label="Bulk Send Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e336 ">
              <p>Yes, maximum 100,000 recipients.</p>
              <p style="margin-bottom:0;">You can limit the total number of messages
                sent using the Frequency Cap defined in Distributed Marketing
                Administration.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e317 ">
              <p><strong>Sending:</strong> Send from {X}</p>
              <p style="margin-bottom:0;" dir="ltr">Distributed Marketing supports sending from record owner and running
                user.</p>
            </td>

            <td data-label="Contact/Lead/Person Account" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e320 ">Yes</td>

            <td data-label="List Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e323 ">Yes</td>

            <td data-label="Cases" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e326 ">Yes</td>

            <td data-label="Opportunities" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e329 ">Yes</td>

            <td data-label="Single Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e333 ">Yes</td>

            <td data-label="Bulk Send Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e336 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e317 ">
              <p style="margin-bottom:0;"><strong>Sending:</strong> Schedule send</p>
            </td>

            <td data-label="Contact/Lead/Person Account" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e320 ">Yes</td>

            <td data-label="List Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e323 ">Yes</td>

            <td data-label="Cases" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e326 ">Yes</td>

            <td data-label="Opportunities" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e329 ">Yes</td>

            <td data-label="Single Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e333 ">Yes</td>

            <td data-label="Bulk Send Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e336 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e317 ">
              <p dir="ltr"><strong>Message Personalization:</strong> Per-individual modifications</p>
              <p style="margin-bottom:0;" dir="ltr">Example: Select a single recipient and modify the email.</p>
            </td>

            <td data-label="Contact/Lead/Person Account" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e320 ">Yes</td>

            <td data-label="List Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e323 ">Yes</td>

            <td data-label="Cases" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e326 ">Yes</td>

            <td data-label="Opportunities" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e329 ">Yes</td>

            <td data-label="Single Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e333 ">Yes</td>

            <td data-label="Bulk Send Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e336 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e317 ">
              <p dir="ltr"><strong>Message Personalization: </strong>Per-group modifications</p>
              <p style="margin-bottom:0;" dir="ltr">Example: From 100 recipients, select 5 and modify the email for the
                selected 5.</p>
            </td>

            <td data-label="Contact/Lead/Person Account" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e320 ">N/A</td>

            <td data-label="List Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e323 ">No</td>

            <td data-label="Cases" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e326 ">N/A</td>

            <td data-label="Opportunities" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e329 ">N/A</td>

            <td data-label="Single Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e333 ">N/A</td>

            <td data-label="Bulk Send Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e336 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e317 ">
              <p dir="ltr"><strong>Message Personalization: </strong>Per batch modifications</p>
              <p style="margin-bottom:0;" dir="ltr">Example: Modify the email for all selected recipients.</p>
            </td>

            <td data-label="Contact/Lead/Person Account" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e320 ">N/A</td>

            <td data-label="List Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e323 ">Yes</td>

            <td data-label="Cases" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e326 ">N/A</td>

            <td data-label="Opportunities" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e329 ">N/A</td>

            <td data-label="Single Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e333 ">N/A</td>

            <td data-label="Bulk Send Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e336 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e317 "><strong>Message Personalization:</strong> Default modifications</td>

            <td data-label="Contact/Lead/Person Account" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e320 ">Yes, through Quick Send defaults.</td>

            <td data-label="List Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e323 ">Yes, through Quick Send defaults.</td>

            <td data-label="Cases" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e326 ">Yes, through Quick Send defaults.</td>

            <td data-label="Opportunities" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e329 ">Yes, through Quick Send defaults.</td>

            <td data-label="Single Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e333 ">Yes, through Quick Send defaults.</td>

            <td data-label="Bulk Send Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e336 ">Yes, through Quick Send defaults.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e317 "><strong>Compliance &amp; Approvals: </strong>Manual Approvals</td>

            <td data-label="Contact/Lead/Person Account" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e320 ">Yes</td>

            <td data-label="List Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e323 ">Yes</td>

            <td data-label="Cases" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e326 ">Yes</td>

            <td data-label="Opportunities" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e329 ">Yes</td>

            <td data-label="Single Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e333 ">Yes</td>

            <td data-label="Bulk Send Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e336 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e317 "><strong>Compliance &amp; Approvals: </strong>Restricted Words</td>

            <td data-label="Contact/Lead/Person Account" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e320 ">Yes</td>

            <td data-label="List Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e323 ">Yes</td>

            <td data-label="Cases" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e326 ">Yes</td>

            <td data-label="Opportunities" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e329 ">Yes</td>

            <td data-label="Single Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e333 ">Yes</td>

            <td data-label="Bulk Send Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e336 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e317 "><strong>Compliance &amp; Approvals: </strong>Submission Cap</td>

            <td data-label="Contact/Lead/Person Account" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e320 ">Yes</td>

            <td data-label="List Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e323 ">Yes, but sending is disabled if the target audience is greater than your
              remaining sends.</td>

            <td data-label="Cases" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e326 ">Yes</td>

            <td data-label="Opportunities" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e329 ">Yes</td>

            <td data-label="Single Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e333 ">Yes</td>

            <td data-label="Bulk Send Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e336 ">Yes, but sending is disabled if the target audience is greater than your
              remaining sends.</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e317 "><strong>Compliance &amp; Approvals: </strong>Message Cap</td>

            <td data-label="Contact/Lead/Person Account" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e320 ">N/A</td>

            <td data-label="List Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e323 ">N/A</td>

            <td data-label="Cases" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e326 ">N/A</td>

            <td data-label="Opportunities" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e329 ">N/A</td>

            <td data-label="Single Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e333 ">N/A</td>

            <td data-label="Bulk Send Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e336 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e317 ">
              <strong>Extend Distributed Marketing: </strong>
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_dm_add_custom_personalization_interactions.htm&amp;release=264.0.0&amp;type=5" title="The Distributed Marketing personalization flow includes these interaction tabs: Edit and Send Settings. Add one or more interaction tabs for more complex use cases, such as carbon copying or sending to alternate email addresses. To extend Distributed Marketing interactions, create a custom external integration Lightning component, register it with Distributed Marketing, and name the new tab in Distributed Marketing Administration.">Custom Personalization
                Interaction</a>
            </td>

            <td data-label="Contact/Lead/Person Account" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e320 ">Yes</td>

            <td data-label="List Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e323 ">Yes</td>

            <td data-label="Cases" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e326 ">Yes</td>

            <td data-label="Opportunities" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e329 ">Yes</td>

            <td data-label="Single Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e333 ">Yes</td>

            <td data-label="Bulk Send Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e336 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e317 ">
              <strong>Extend Distributed Marketing: </strong>
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_dm_extend_entry_event_data.htm&amp;release=264.0.0&amp;type=5" title="Distributed Marketing includes a standard set of fields used to populate the associated journey's entry source data extension. You can add fields to the standard set to include data from contact or lead objects. When a campaign member is approved through Distributed Marketing or when a Quick Send message is sent, the values of the additional data fields for the underlying contact or lead are added to the entry source data extension in Marketing Cloud Engagement. Use this data for Marketing Cloud Engagement journey decisions, content personalization, and more.">Extend Entry Source Data</a>
            </td>

            <td data-label="Contact/Lead/Person Account" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e320 ">Yes</td>

            <td data-label="List Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e323 ">Yes</td>

            <td data-label="Cases" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e326 ">Yes</td>

            <td data-label="Opportunities" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e329 ">Yes</td>

            <td data-label="Single Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e333 ">Yes</td>

            <td data-label="Bulk Send Quick Send From Message Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d18324e336 ">Yes</td>

          </tr>
        </tbody>
      </table>

- **[Set Up Quick Send from Contacts, Leads, and Accounts](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_contacts_leads_accounts.htm&release=264.0.0&type=5)**  
    To set up Quick Send to individuals, add the Quick Send Lightning component in Lightning App Builder or Experience Builder to Contact, Lead, or Account page layouts. You can’t set up Quick Send for business accounts.
- **[Set Up Quick Send from List Views](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_list_view.htm&release=264.0.0&type=5)**  
    To set up Quick Send to List Views, add the Send Quick Send Message custom button to the Contact, Lead, or Person Account List View Search Layout in Lightning App Builder. Users can send up to 75 recipients at once.
- **[Set Up Quick Send from Cases](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_setup_case.htm&release=264.0.0&type=5)**  
    To set up Quick Send from a case, add the MCDM Quick Send Message Lightning component to the Case page layout in the Lightning App Builder or Experience Builder to a Case.
- **[Set Up Quick Send from Opportunity Records](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_setup_qs_opportunity_record.htm&release=264.0.0&type=5)**  
    To set up Quick Send to Opportunity Records, add the Send Quick Send Email custom button to the Contact, Lead, or Person Account List View Search Layout in Lightning App Builder. Quick Send to Opportunity Records isn’t supported in Experience Cloud.
- **[Set Up Quick Send from Quick Send Message Records](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_setup_message_record.htm&release=264.0.0&type=5)**  
    To set up Quick Send from a Quick Send Message Record, add the MCDM Quick Send Audience component to the Quick Send Message page layout in the Lightning App Builder or Experience Builder. When enabled, users can search for, select, and send a single contact, lead, or person account without leaving the message.
- **[Enable Journeys for Quick Send](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_enable_journeys_quick_send.htm&release=264.0.0&type=5)**  
    Marketers can make up to 1,000 Marketing Cloud Engagement journeys per connected Business Unit available in Distributed Marketing Quick Send workflows. Journeys are available in all Distributed Marketing Quick Send workflows and can be shared with users using sharing rules.