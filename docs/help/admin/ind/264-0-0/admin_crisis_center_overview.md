---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 330f15d4efe9735e2ccc791c9dc02e2480dbc0fb161d4bbb4fda670b4941178a
title: Crisis Support Center Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_crisis_center_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51a57c494f8a1a8de5c500de69a26da275b24a7933b7ef46be1f219f3f2799b9
description: Empower counselors to swiftly respond to a crisis using a simplified intake flow that records details about the client and the interaction. Users can also capture notes, track the client’s interaction history, create and share Knowledge articles, search for beds, create referrals, and share provider details.
products:
  - Health
release: "264"
---
# Crisis Support Center Management

Empower counselors to swiftly respond to a crisis using a simplified intake flow that records details about the client and the interaction. Users can also capture notes, track the client’s interaction history, create and share Knowledge articles, search for beds, create referrals, and share provider details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Crisis Support Center Management uses these Salesforce components to deliver crisis support services:

- Action Launcher: Access quick actions and assessments that are configured for the Crisis Support Center Management app.
- Actionable Segmentation: Create actionable lists of clients and providers for follow-ups by using actionable list definitions.
- Bed Search: Find beds across facilities based on criteria such as bed type, services, and last known bed availability.
- Intake Flow, Engagement Interaction, and Messaging Session: Capture client information, engagement details including call participants, engagement topics, and call duration, and messaging details including messaging user and messaging channel.
- Flows: Use flows to automate processes that create referrals and send emails to facility admins to update and confirm bed availability.
- Knowledge: Search for and create informative Knowledge articles to share with clients.
- Notes: Quickly record call details and observations, and capture a call summary.
- Provider Search: Find providers based on criteria such as location and specialty, and share those details with clients.
- Timeline: View a client’s complete interaction history and create new records directly.

Additionally, you can:

- Set up Experience Cloud sites for clients to communicate with counselors using live chat and for facility admins to update and confirm bed availability.
- Set up Omni-Channel to route inbound SMS and live chat requests from clients to crisis center counselors.

- **[Assign Permission Sets to Crisis Support Center Users](https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_assign_permission_sets_and_permission_set_licenses.htm&release=264.0.0&type=5)**  
    Provide crisis center counselors, volunteers, and managers with the permission sets required to use the Crisis Support Center Management app. Permission set licenses are assigned by default when you assign permission sets to users.
- **[Enable Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_enable_crisis_center_app.htm&release=264.0.0&type=5)**  
    To use Crisis Support Center Management, first enable the app in your org.
- **[Set Up Open CTI for Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_set_up_open_cti.htm&release=264.0.0&type=5)**  
    Integrate the Crisis Support Center Management app with Open Computer Telephony Integration (CTI) so that crisis center counselors can receive calls directly in Salesforce.
- **[Intake Flow and Engagement Interaction for Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_intake_flow_and_engagement_interaction.htm&release=264.0.0&type=5)**  
    When a crisis center counselor accepts a call using Open CTI Softphone integrated with the Crisis Support Center Management app, the intake flow automatically opens in the Engagement Interaction tab. The counselor can capture client details and associate the client with an existing account or create a new one. The details of the interaction are stored in Engagement Interaction, Engagement Attendee, and the Engagement Topic records.
- **[Enable and Configure Notes for Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_enable_and_configure_notes.htm&release=264.0.0&type=5)**  
    Enable Notes so that counselors can capture observations and details that the client shares, and record a summary after a call has ended. Then, add the Notes related list to the Case page layout using the page layout editor.
- **[Enable Enhanced Timeline for Crisis Support Center Management App](https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_enable_enhanced_timeline.htm&release=264.0.0&type=5)**  
    If you haven’t already enabled Enhanced Timeline in your org, enable this feature for Crisis Support Center Management to give users a chronological view of a client’s interaction history. Enhanced Timeline is an interactive component that displays past engagements, engagement topics, and cases. Users can also create and update records.
- **[Enable Provider Search for Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_enable_provider_search.htm&release=264.0.0&type=5)**  
    Enable Provider Search so that crisis center counselors can search for relevant providers for clients, directly in the Crisis Support Center Management app. Then, ensure that data about practitioners, facilities, and their relationships is set up correctly.
- **[Configure Bed Search for Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_crisis_center_bed_search.htm&release=264.0.0&type=5)**  
    Set up data about care facility beds—and the associated healthcare facilities, care programs, products, and bed types—so that users can search for beds across facilities.
- **[Enable Users to Create Knowledge Articles for Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_enable_users_to_create_knowledge_articles.htm&release=264.0.0&type=5)**  
    Authorize experienced crisis center managers, crisis center counselors, and behavioral specialists to create knowledge articles to share with clients. For example, clients may benefit from an article that explains how to deal with an anxiety attack.
- **[Configure Assessments for Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_configure_assessments.htm&release=264.0.0&type=5)**  
    Assessments help counselors gain a better understanding of a client’s risk. To use and customize samples of standard intake, risk, and safety plan assessments, you must install OmniStudio, enable Discovery Framework, and then deploy the sample assessments.
- **[Action Launcher for Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.admin_crisis_center_action_launcher.htm&release=264.0.0&type=5)**  
    Help crisis center counselors to quickly launch commonly used assessments, processes and workflows so that they can provide uninterrupted crisis support services without having to navigate to other pages. Configure frequently used assessments and actions, and pin them to the Action Launcher component for easy access.
- **[Create Referral Flow for Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_crisis_center_create_referral_flow_setup.htm&release=264.0.0&type=5)**  
    Counselors can ensure that clients receive timely care by referring them to the right provider or facility using the Create Referral flow. This flow helps users gather relevant client, provider, and facility details and creates related referral records for them. You can configure this flow to meet your unique business needs. You can also add the Create Referral action to the Bed Search component.
- **[Set Up an Experience Site for Facility Admins to Update Bed Availability](https://help.salesforce.com/s/articleView?id=ind.hc_admin_crisis_center_exp_site_update_and_confirm_bed_availability.htm&release=264.0.0&type=5)**  
    Emails sent to care facility admins contain links that redirect them to your Experience site, where they can update the available bed count in their facilities.
- **[Clone the Send Emails to Request Facility Bed Availability Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_crisis_center_clone_and_configure_bed_availability_flow.htm&release=264.0.0&type=5)**  
    Clone the Send Emails to Request Facility Bed Availability flow and set the cloned flow to run on a schedule. This flow sends emails to facility admins that includes a link to your Experience site, where they can update their available care facility bed count. This update is automatically reflected in your org.
- **[Clone the Send Email to Account Contacts Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_crisis_center_clone_send_email_to_account_contacts_flow.htm&release=264.0.0&type=5)**  
    Clone the Send Email to Account Contacts flow and add your Experience site URL to the emails sent to care facility admins. Clicking the link redirects admins to your Experience site, where they can update the available bed count in their facilities and confirm the availability of requested beds for referrals.
- **[Enhanced Web Chat in Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_crisis_center_messaging_for_web.htm&release=264.0.0&type=5)**  
    Enhanced Web Chat enables clients to communicate with counselors using web chat in an Experience site. Omni-Channel routes incoming messaging requests from guest users to counselors. When a counselor accepts a request, an Omnistudio Data Mapper creates a messaging session record and opens the intake flow OmniScript. Counselors use the intake flow to capture client details and associate the client with a new or existing account. Saving the client details automatically creates a case record.
- **[Set Up an Experience Site for Guest Users to Use Web Chat](https://help.salesforce.com/s/articleView?id=ind.hc_admin_crisis_center_exp_site_guest_users_web_chat.htm&release=264.0.0&type=5)**  
    Set up an Experience site and deploy Enhanced Web Chat to your site so that guest users can chat with crisis center counselors.
- **[Messaging for SMS in Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_crisis_center_messaging_for_sms.htm&release=264.0.0&type=5)**  
    Messaging for SMS in Crisis Support Center Management provides a communication channel for clients who prefer to message with counselors instead of speaking with them on a call. When a client sends an SMS to the crisis center’s helpline number, Omni-Channel routes the messaging request to qualified counselors. When a counselor accepts the request, an Omnistudio Data Mapper creates a messaging session record and opens the intake flow OmniScript.
- **[Actionable Segmentation for Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_crisis_center_actionable_segmentation.htm&release=264.0.0&type=5)**  
    Create follow-up lists of providers and clients using actionable list definitions and actionable lists. Actionable list definitions use Data Processing Engine to create datasets using information from different objects. Then, you can create actionable lists for follow-ups using these datasets.
- **[Use Crisis Support Center Management](https://help.salesforce.com/s/articleView?id=ind.crisis_center_use_crisis_center_app.htm&release=264.0.0&type=5)**  
    Providing compassionate support services to clients experiencing mental and behavioral health crises means more than just knowing what to do and say. It’s also about having the right tools to deliver the care and support the clients need as quickly as possible. Crisis Support Center Management empowers you with tools that help build a deeper rapport with a client, gain a better understanding of their mental and behavioral state, and provide timely crisis support services.