---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42f0c37d09582136c210feaf674aa51c9585e09e1000e518b55a0cea3b8461aa
title: Get Your Org Ready for the Student Success Chatbot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_chatbot_org_prep.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_org_prep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90fbe1fbb11e7baf1bbed9b4062099b00eb73ab188e0c8a9d5dbcbe03f053d0e
description: Complete these tasks to set up your org to use the Student Success chatbot.
products:
  - Nonprofit
  - Education
release: "264"
---
# Get Your Org Ready for the Student Success Chatbot

Complete these tasks to set up your org to use the Student Success chatbot.

- **[Before You Begin](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_org_prep.htm&release=264.0.0&type=5)**  
    There's a lot to set up before you can activate a chatbot. The process takes time, so plan accordingly.
- **[Set Up Messaging](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_org_prep.htm&release=264.0.0&type=5)**  
    To deploy the Student Success chatbot, you need an SMS number. We recommend that you use a short code, which is a 5- or 6-digit phone number suitable for high-volume messaging. In the US and Canada, a toll-free 10-digit number also works.
- **[Set Up Messaging Templates](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_org_prep.htm&release=264.0.0&type=5)**  
    The Student Success chatbot needs two templated messages to send to students. One asks them to engage with the bot, and the other reminds them that they have tasks to complete. You can compose messages in a voice that matches your institution’s style, but the keywords (in CAPS) are required.
- **[Set Up Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_org_prep.htm&release=264.0.0&type=5)**  
    To deploy the Student Success chatbot to an Experience Cloud site such as a community or portal, configure the site for public access.
- **[Enable and Configure Omni-Channel](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_org_prep.htm&release=264.0.0&type=5)**  
    Omni-Channel helps you manage interactions between your students and the Student Success chatbot. Configure Omni-Channel to route SMS sessions from students to the Student Success chatbot.
- **[Verify and Create a Queue](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_org_prep.htm&release=264.0.0&type=5)**  
    To set up Chat and ensure that students can access the Student Success chatbot, create a queue.
- **[Enable and Configure Chat](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_org_prep.htm&release=264.0.0&type=5)**  
    Make sure that Chat is enabled and configured in your org.
- **[Create an Embedded Service Deployment](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_org_prep.htm&release=264.0.0&type=5)**  
    If you're deploying the Student Success Chatbot to an Experience Cloud site or by using a messaging channel, create an embedded service deployment. We don't provide a default deployment.
- **[Configure the Chatbot Welcome Outbound Flow](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_org_prep.htm&release=264.0.0&type=5)**  
    The Student Success chatbot uses an outbound flow to invite students to interact with the bot. Customize the flow, Student Success Chatbot: Welcome, with the details of your messaging channel.
- **[Configure the Chatbot Task Reminder Flow](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_org_prep.htm&release=264.0.0&type=5)**  
    The Student Success chatbot uses an outbound flow to update students about upcoming Task deadlines. Customize the flow, Student Success Chatbot: Due Date Reminder, with the details of your messaging channel.

## Before You Begin

There's a lot to set up before you can activate a chatbot. The process takes time, so plan accordingly.

The Student Success chatbot is designed to be accessed via SMS. Although chatbots exist independently of the messaging channels by which they are accessed, it’s useful to have a basic Experience Cloud Site that helps you test the chatbot.

Use this table to help you identify which setup tasks are required.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17914e162">
                <p style="margin-bottom:0;">Task</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17914e168">
                <p style="margin-bottom:0;">Required for SMS?</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17914e174">
                <p style="margin-bottom:0;">Required for Experience Cloud Site?</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e162 ">

              </td>

              <td data-label="Required for SMS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e168 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Required for Experience Cloud Site?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e174 ">
                <p style="margin-bottom:0;">No</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e162 ">

              </td>

              <td data-label="Required for SMS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e168 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Required for Experience Cloud Site?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e174 ">
                <p style="margin-bottom:0;">No</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e162 ">

              </td>

              <td data-label="Required for SMS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e168 ">
                <p style="margin-bottom:0;">No</p>
              </td>

              <td data-label="Required for Experience Cloud Site?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e174 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e162 ">

              </td>

              <td data-label="Required for SMS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e168 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Required for Experience Cloud Site?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e174 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e162 ">

              </td>

              <td data-label="Required for SMS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e168 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Required for Experience Cloud Site?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e174 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e162 ">

              </td>

              <td data-label="Required for SMS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e168 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Required for Experience Cloud Site?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e174 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e162 ">

              </td>

              <td data-label="Required for SMS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e168 ">
                <p style="margin-bottom:0;">Recommended</p>
              </td>

              <td data-label="Required for Experience Cloud Site?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e174 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e162 ">

              </td>

              <td data-label="Required for SMS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e168 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Required for Experience Cloud Site?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e174 ">
                <p style="margin-bottom:0;">No</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e162 ">

              </td>

              <td data-label="Required for SMS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e168 ">
                <p style="margin-bottom:0;">Yes</p>
              </td>

              <td data-label="Required for Experience Cloud Site?" class="slds-cell-wrap" style="vertical-align:top;" headers="d17914e174 ">
                <p style="margin-bottom:0;">No</p>
              </td>

            </tr>
          </tbody>
        </table>

## Set Up Messaging

To deploy the Student Success chatbot, you need an SMS number. We recommend that you use a short code, which is a 5- or 6-digit phone number suitable for high-volume messaging. In the US and Canada, a toll-free 10-digit number also works.

See [Considerations for Text Messaging](https://help.salesforce.com/s/articleview?id=service.messaging_text_message_considerations.htm&type=5) and [SMS Messaging Carrier Filtering](https://help.salesforce.com/s/articleview?id=service.messaging_setup_sms_carrier_filtering.htm&type=5) in Salesforce Help.

1. Follow the instructions to [Set Up Messaging Channels](https://help.salesforce.com/s/articleview?id=sf.messaging_create_channels.htm&type=5). Make sure that you set the channel as **Active**.
2. When complete, make a note of your Developer Name (API Name) and Messaging Platform Key (SMS number), which you'll need later when you configure the outbound flow and set up the chatbot channel.
3. In the Routing section, add Student Success Chatbot to the Queue.
4. For Opt-In Confirmation, add this message: Thanks for opting in! I'll continue to send you messages to help you stay on top of tasks in your Success Plans.
    
    This confirmation message is used in all SMS opt-ins in your org, including any that already exist. Make sure that the message you compose can be used in all circumstances.
5. Remove **end** from the default list of opt-out keywords.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)
    
    Note The keywords in Messaging Channel Settings take precedence over any keywords in the bot.

## Set Up Messaging Templates

The Student Success chatbot needs two templated messages to send to students. One asks them to engage with the bot, and the other reminds them that they have tasks to complete. You can compose messages in a voice that matches your institution’s style, but the keywords (in CAPS) are required.

1. Create a message to welcome students and allow them to engage with the bot.
    
    1. In Setup, search for and select **Messaging Templates**.
    2. Click **New**.
    3. For Template Name, enter Student Success Chatbot: Welcome and then press Tab to autopopulate the Developer Name with Student\_Success\_Chatbot\_Welcome. Make a note of the developer name, which you’ll need later.
    4. For Description, enter The message that the bot sends to a student when they're added to the Student Success chatbot recipients.
    5. Enter your message:
        
        Hi {!Contact.FirstName}! :wave: I'm the Student Success bot, a digital assistant. I'm here to help you have a successful student journey.
        
        Reply with PREFERENCES to manage when I contact you or SUCCESS to update your Success Plan.
    6. Select **Channels: SMS**.
    7. Save your changes.
2. Create a message that reminds students that they have tasks to complete.
    
    1. Click **New**.
    2. For Template Name, enter Student Success Chatbot: Task Reminder and then press Tab to autopopulate the Developer Name with Student\_Success\_Chatbot\_Task\_Reminder.
    3. For Description, enter The message that the bot sends to a student to remind them that they have tasks to complete.
    4. Enter your message:
        
        Hi {!Contact.FirstName}! :wave: This is a reminder that you have tasks to complete.
        
        Reply with SUCCESS to update your Success Plan or PREFERENCES to manage when I contact you.
    5. Select **Channels: SMS**.
    6. Save your changes.

## Set Up Your Experience Cloud Site

To deploy the Student Success chatbot to an Experience Cloud site such as a community or portal, configure the site for public access.

Here's how to create a basic site by using a template. If you already have a site, just make sure that it's configured for public access.

1. From Setup, search for and then select **All Sites**. If you don't see this option, [enable Digital Experiences](https://help.salesforce.com/articleview?id=networks_enable.htm).
2. Click **New**.
3. Select a template. We recommend that you use the Customer Service template.
4. Click **Get Started**.
5. Enter a name and the part of the site's URL that identifies the site.
6. Click **Create**.

Make sure that you consult with your support staff and other strategic leaders in your institution as you build out your Student Success chatbot site. For a comprehensive guide to the many aspects of Experience Cloud, see [Set Up and Manage Experience Cloud Sites](https://help.salesforce.com/articleview?id=experience.networks_overview.htm&type=5).

Now make sure that the site is available to your students.

1. To open Experience Builder, from the site's Workspace, click **Builder**.
2. To open the site's Settings page, click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_experience_builder_settings_icon.png).
3. On the General tab, select **Public can access this site**.

When you're ready, click **Publish** so that your site is ready for the chatbot.

## Enable and Configure Omni-Channel

Omni-Channel helps you manage interactions between your students and the Student Success chatbot. Configure Omni-Channel to route SMS sessions from students to the Student Success chatbot.

1. Enable Omni-Channel (if you haven't already).
    
    1. From Setup, search for and then select **Omni-Channel Settings**.
    2. Select **Enable Omni-Channel**.
    3. Save your changes.
2. Verify or create the Student Success chatbot routing configuration.
    
    1. From Setup, search for and then select **Routing Configurations**.
    2. Click the default **Student Success Chatbot** configuration and verify these details. If you don't have this configuration, create it.
        
        - Routing Configuration Name: Student Success Chatbot
        - Developer Name: Student\_Success\_Chatbot
        - Routing Priority: 1
        - Routing Model: Most Available
        - Units of Capacity: 1.00
    3. Save your changes.

## Verify and Create a Queue

To set up Chat and ensure that students can access the Student Success chatbot, create a queue.

1. From Setup, search for and then select **Queues**.
2. Click the default **Student Success Chatbot** queue and verify these details. If you don't have this queue, create it.
    
    - Label: Student Success Chatbot
    - Queue Name: Student\_Success\_Chatbot
    - Supported Objects: Messaging User, Chat Session, Chat Transcript, and Messaging Session
    - Routing Configuration: Student Success Chatbot
    - Queue Members: Leave blank if using the Basic Chatbot User, or add your custom User.
3. Save your changes.

## Enable and Configure Chat

Make sure that Chat is enabled and configured in your org.

1. Enable Chat.
    
    1. From Setup, search for and then select **Chat Settings**.
    2. Select **Enable Chat**.
    3. Save your changes.
2. Create a new chat button.
    
    We don't provide a default button.
    
    1. From Setup, search for and then select **Chat Buttons & Invitations**.
    2. Click **New**.
    3. Fill out these details.
        
        - Type: Chat Button
        - Name: Student Success Chatbot
        - Developer Name: Student\_Success\_Chatbot
        - Routing Type: Omni-Channel
        - Queue: Student Success Chatbot
    4. Save your changes.
3. Verify or create a Student Success Agent chat deployment.
    
    1. From Setup, in the Chat section, search for and then select **Deployments**.
    2. Click the default **Chat Setup Flow** deployment and verify these details. If you don't have this deployment, create it.
        
        - Chat Deployment Name: Chat Setup Flow
        - Developer Name: live\_agent\_setup\_flow
        - Chat Window Title: Live Chat
    3. Save your changes.

## Create an Embedded Service Deployment

If you're deploying the Student Success Chatbot to an Experience Cloud site or by using a messaging channel, create an embedded service deployment. We don't provide a default deployment.

1. From Setup, search for and then select **Embedded Service Deployments**.
2. Click **New Deployment**.
3. Choose a conversation type by selecting **Embedded Chat**, and then click **Next**.
4. Fill out these details.
    
    - Embedded Service Deployment Name: Student Success Chatbot
    - API Name: Student\_Success\_Chatbot
    - Site Endpoint: Select your Experience Cloud site.
5. Save your changes.
6. On the Student Success Chatbot page, under Chat Settings, click **Start**.
7. Verify these details.
    
    - Chat Deployment is set to the Chat Setup Flow.
    - Chat Button is set to the Student Success Chatbot.
8. Save your changes.
9. Switch the **Pre-Chat page** setting to inactive.
10. In the Offline support section, a warning message about Guest Access to the Support API appears. To remove this warning message, click **Enable on “Your\_Experience\_Cloud\_Site”**.

## Configure the Chatbot Welcome Outbound Flow

The Student Success chatbot uses an outbound flow to invite students to interact with the bot. Customize the flow, Student Success Chatbot: Welcome, with the details of your messaging channel.

1. From Setup, search for and then select **Flows**.
2. Click **Student Success Chatbot: Welcome**.
    
    The flow has a gap that we will close with an action.
3. From Toolbox, select the **Elements** tab, and then add an Action to the canvas.
4. Select the Messaging category, and then search for and select the **Messaging Notification** action.
5. Complete these fields.
    
    Label
    
    Enter Welcome, and then press Tab to autopopulate the API Name.
    
    Description
    
    Enter a description such as Sends an SMS to students to invite them to engage with the Student Success Chatbot.
    
    Messaging Channel Unique Name
    
    The developer name that’s associated with the messaging channel, such as Text\_US\_18001231234. If you didn't make a note of the Developer Name when you set up the messaging channel, in Setup, search for and select **Messaging Settings**. In Channels, click the action menu for the number that you're using, select **Edit**, and then look for the Developer Name.
    
    Messaging Template Unique Name
    
    The developer name that’s associated with the messaging template. Enter Student\_Success\_Chatbot\_Welcome.
    
    Context Record ID
    
    A record that provides context for the merge fields. Select **Include**, and then enter {!Get\_Contact.Id}.
    
    ConversationBroadcast Record ID
    
    Don't include.
    
    Recipient Phone Number
    
    The destination phone number for the message. Select **Include**, and then enter {!Get\_Contact.MobilePhone}.
    
    Recipient Record ID
    
    The ID of a MessagingEndUser or record with a phone number. Select **Include**, and then enter {!Get\_Contact.Id}.
    
    Triggered Outbound Type
    
    Don't include.
6. Click **Done**.
7. Create a connection from the Update Records node to the Welcome Action node.
8. Create a connection from the Welcome Action node to the Assignment node.
    
    ![The Welcome Action node called out between the Update Records and Assignment nodes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_setup_chatbot_flow_welcome.png)
9. Click **Save As**, and then select **A New Version**.
10. Keep the name, and then save and activate the new version of the flow.

## Configure the Chatbot Task Reminder Flow

The Student Success chatbot uses an outbound flow to update students about upcoming Task deadlines. Customize the flow, Student Success Chatbot: Due Date Reminder, with the details of your messaging channel.

1. From Setup, search for and then select **Flows**.
2. Click **Student Success Chatbot: Due Date Reminder**.
    
    Add your send reminder text to the flow.
3. From Toolbox, select the **Elements** tab, and then add an Action to the canvas.
4. Select the Messaging category, and then search for and select the **Messaging Notification** action.
5. Complete these fields.
    
    Label
    
    Enter Send Text Reminder to Contact, and then press Tab to autopopulate the API Name.
    
    Description
    
    Enter a description such as Sends an SMS to remind the student that they have upcoming Tasks, and invites the student to provide updates.
    
    Messaging Channel Unique Name
    
    The developer name that’s associated with the messaging channel, such as Text\_US\_18001231234. If you didn't make a note of the Developer Name when you set up the messaging channel, in Setup, search for and select **Messaging Settings**. In Channels, click the action menu for the number that you're using, select **Edit**, and then look for the Developer Name.
    
    Messaging Template Unique Name
    
    The developer name that’s associated with the messaging template. Enter Student\_Success\_Chatbot\_Task\_Reminder.
    
    Context Record ID
    
    A record that provides context for the merge fields. Select **Include**, and then enter {!Get\_Contact\_to\_Message.Id}.
    
    ConversationBroadcast Record ID
    
    Don't include.
    
    Recipient Phone Number
    
    The destination phone number for the message. Select **Include**, and then enter {!Loop\_Through\_Unique\_Contacts}.
    
    Recipient Record ID
    
    The ID of a MessagingEndUser or record with a phone number. Select **Include**, and then enter {!Get\_Contact.Id}.
    
    Triggered Outbound Type
    
    Don't include.
6. Click **Done**.
7. Create a connection from the Get Contact to Message node to the Welcome Action node.
8. Create a connection from the Send Text Reminder Action node to the Loop Through Unique Contacts node.
    
    ![The task flow connections and nodes with a callout on the Send Text Reminder to Contact action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_setup_chatbot_flow_task.png)
9. In the Start node, in the first Flow Starts section, click **Edit**.
    
    You can see here that the flow is scheduled to run every day at 5:30 PM. This is when students will be reminded about their upcoming Tasks.
10. If desired, change the time when the flow runs.
11. Click **Save As**, and then select **A New Version**.
12. Keep the name, and then save and activate the new version of the flow. Ignore the warning about the Get Tasks element.