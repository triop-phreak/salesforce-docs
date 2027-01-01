---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32b12597033f33fc040e094379a5788ae5e851726b8c1299d47167b7a8d5b97b
title: Deploy Automotive Warranty Claims Assistance for Partners to Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c56472941426a6c5ec85603dc39bcc5d8613bd4133df7f23d7b9a5c3fd2f7ce
description: Make your Automotive Warranty Claims Assistance for Partners agent available to customers directly on your Experience Cloud site. Configure chat and routing settings to handle incoming inquiries, and use a deployment to embed the messaging experience for your customers.
products:
  - Automotive
release: "264"
---
# Deploy Automotive Warranty Claims Assistance for Partners to Experience Cloud Site

Make your Automotive Warranty Claims Assistance for Partners agent available to customers directly on your Experience Cloud site. Configure chat and routing settings to handle incoming inquiries, and use a deployment to embed the messaging experience for your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103402e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103402e77 ">To create and edit a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103402e77 ">Manage Flow permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103402e77 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103402e77 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND View Setup and Configuration AND be an experience
                admin, publisher, or builder in that site</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- [Prepare Your Org for Automotive Warranty Claims Assistance for Partners​](https://help.salesforce.com/s/articleView?id=ind.auto_genai_warranty_claims_mgmt_for_partners_setup_prep_org.htm&release=264.0.0&type=5 "Before you get started with Automotive Warranty Claims Assistance for Partners, configure your org with the required licenses, prepare your data records and set up required features to use this agent.").
- [Configure User Permissions for Automotive Warranty Claims Assistance for Partners](https://help.salesforce.com/s/articleView?id=ind.auto_genai_warranty_claims_mgmt_for_partners_perms.htm&release=264.0.0&type=5 "Assign the required permissions to users for enabling the Automotive Warranty Claims Assistance for Partners agent.").
- [Create an Agent from an Agentforce Automotive Warranty Claims Assistance for Partners Template](https://help.salesforce.com/s/articleView?id=ind.auto_genai_warranty_claims_mgmt_for_partners_create_agent.htm&release=264.0.0&type=5 "Use the Automotive Warranty Claims Assistance for Partners agent template to quickly build an agent that autonomously handles the warranty life-cycle for vehicles and assets that customers can access from an Experience Cloud site.").

1. Enable Messaging Settings.
    1. From Setup, in the Quick Find box, enter Messaging, and select **Messaging Settings**.
    2. Turn on Messaging.
2. Create Routing Configurations for Your Queues
    
    1. From Setup in Salesforce Classic, enter Routing in the Quick Find box, select Routing Configurations, then click **New**.
    2. Specify the settings for your routing configuration as follows and save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d103402e197-option" id="d103402e201">Field</th><td style="vertical-align:top;" headers="d103402e197-desc d103402e201">Value</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e197-option" id="d103402e210">Routing Configuration Name</th><td style="vertical-align:top;" headers="d103402e197-desc d103402e210">messagingRoutingConfig</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e197-option" id="d103402e219">Developer Name</th><td style="vertical-align:top;" headers="d103402e197-desc d103402e219">messagingRoutingConfig</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e197-option" id="d103402e228">Routing Priority</th><td style="vertical-align:top;" headers="d103402e197-desc d103402e228">1</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e197-option" id="d103402e237">Routing Model</th><td style="vertical-align:top;" headers="d103402e197-desc d103402e237">Most Available</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e197-option" id="d103402e247">Capacity Type</th><td style="vertical-align:top;" headers="d103402e197-desc d103402e247">Inherited</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e197-option" id="d103402e256">Units of Capacity</th><td style="vertical-align:top;" headers="d103402e197-desc d103402e256">5</td></tr></tbody></table>
3. Create a queue.
    
    1. From Setup in Salesforce Classic, enter Queues in the Quick Find box, select **Queues**, then click **New**.
    2. Specify the settings for your queue as follows and save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d103402e291-option" id="d103402e295">Field</th><td style="vertical-align:top;" headers="d103402e291-desc d103402e295">Value</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e291-option" id="d103402e304">Label</th><td style="vertical-align:top;" headers="d103402e291-desc d103402e304">Messaging Queue</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e291-option" id="d103402e313">Queue Name</th><td style="vertical-align:top;" headers="d103402e291-desc d103402e313">Messaging_Queue</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e291-option" id="d103402e322">Send Email to Members</th><td style="vertical-align:top;" headers="d103402e291-desc d103402e322">False</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e291-option" id="d103402e331">Routing Configuration</th><td style="vertical-align:top;" headers="d103402e291-desc d103402e331">messagingRoutingConfig</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e291-option" id="d103402e341">Selected Objects</th><td style="vertical-align:top;" headers="d103402e291-desc d103402e341">Messaging Session</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e291-option" id="d103402e350">Selected Members</th><td style="vertical-align:top;" headers="d103402e291-desc d103402e350">Admin User</td></tr></tbody></table>
4. Create a presence status.
    1. From Setup in Salesforce Classic, enter Presence in the Quick Find box, select **Presence Statuses**, then click **New**.
    2. Enter Label and Developer Name as Available.
    3. For Status Options, select **Online**.
    4. Move Messaging from Available Channels to Selected Channels.
    5. Click **Save**.
5. Create a Presence Status permission set.
    1. From Setup in Salesforce Classic, enter Permission in the Quick Find box, select **Permission Sets**, then click **New**.
    2. For Label and API Name, enter MIAWPermSet.
    3. For Description, enter This permission set grants access to messaging and the Available Messaging Status.
    4. Save your changes.
    5. Under Apps, click on Service Presence Statuses Access.
    6. Click **Edit**.
    7. Move Available to Enabled Service Presence Statuses.
    8. Save your changes.
    9. Click **Manage Assignments**.
    10. Click on **Add Assignments**.
    11. Select Admin User.
    12. Save your changes.
    13. Click **Done**
6. Create a presence configuration.
    1. From Setup in Salesforce Classic, enter Presence in the Quick Find box, select **Presence Configurations**, then click **New**.
    2. For Presence Configuration Name, enter Messaging Presence Configuration.
    3. For Capacity, enter **20**.
    4. Click **Save**.
7. Create a flow for routing to agent and add resources.
    
    See [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US).
    
    1. From Setup, enter Flow in the Quick Find box, select **Flows**, then click **New Flow**.
    2. Select **Start From Scratch**.
    3. Click **Next**.
    4. Select **Omni-Channel Flow** and click **Create**.
    5. From the Toolbox menu, click **New Resource**.
    6. From the Resources panel, click **New Resource** and add the following variables.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d103402e638-option" id="d103402e642">Resource Type</th><td style="vertical-align:top;" headers="d103402e638-desc d103402e642">Variable</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e638-option" id="d103402e651">API Name</th><td style="vertical-align:top;" headers="d103402e638-desc d103402e651">recordId</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e638-option" id="d103402e660">Description</th><td style="vertical-align:top;" headers="d103402e638-desc d103402e660">The recordId is used to assign a messaging session to an Agent.</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e638-option" id="d103402e669">Data Type</th><td style="vertical-align:top;" headers="d103402e638-desc d103402e669">Text</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e638-option" id="d103402e678">Available for input</th><td style="vertical-align:top;" headers="d103402e638-desc d103402e678">Checked</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e638-option" id="d103402e688">Available for output</th><td style="vertical-align:top;" headers="d103402e638-desc d103402e688">Unchecked</td></tr></tbody></table>
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d103402e696-option" id="d103402e700">Resource Type</th><td style="vertical-align:top;" headers="d103402e696-desc d103402e700">Variable</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e696-option" id="d103402e709">API Name</th><td style="vertical-align:top;" headers="d103402e696-desc d103402e709">input_record</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e696-option" id="d103402e718">Description</th><td style="vertical-align:top;" headers="d103402e696-desc d103402e718">Messaging session record assigned to an Agent</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e696-option" id="d103402e727">Data Type</th><td style="vertical-align:top;" headers="d103402e696-desc d103402e727">Record, Object: Messaging Session</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e696-option" id="d103402e736">Available for input</th><td style="vertical-align:top;" headers="d103402e696-desc d103402e736">Checked</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e696-option" id="d103402e746">Available for output</th><td style="vertical-align:top;" headers="d103402e696-desc d103402e746">Unchecked</td></tr></tbody></table>
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d103402e755-option" id="d103402e759">Resource Type</th><td style="vertical-align:top;" headers="d103402e755-desc d103402e759">Variable</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e755-option" id="d103402e768">API Name</th><td style="vertical-align:top;" headers="d103402e755-desc d103402e768">userId</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e755-option" id="d103402e777">Description</th><td style="vertical-align:top;" headers="d103402e755-desc d103402e777">To store the user id of the current logged in user</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e755-option" id="d103402e786">Data Type</th><td style="vertical-align:top;" headers="d103402e755-desc d103402e786">Text</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e755-option" id="d103402e795">Available for input</th><td style="vertical-align:top;" headers="d103402e755-desc d103402e795">Unchecked</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e755-option" id="d103402e805">Available for output</th><td style="vertical-align:top;" headers="d103402e755-desc d103402e805">Unchecked</td></tr></tbody></table>
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d103402e813-option" id="d103402e817">Resource Type</th><td style="vertical-align:top;" headers="d103402e813-desc d103402e817">Variable</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e813-option" id="d103402e826">API Name</th><td style="vertical-align:top;" headers="d103402e813-desc d103402e826">contact</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e813-option" id="d103402e835">Description</th><td style="vertical-align:top;" headers="d103402e813-desc d103402e835">To store the contact of the current logged in user</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e813-option" id="d103402e844">Data Type</th><td style="vertical-align:top;" headers="d103402e813-desc d103402e844">Record, Object: Contact</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e813-option" id="d103402e853">Available for input</th><td style="vertical-align:top;" headers="d103402e813-desc d103402e853">Unchecked</td></tr><tr class=""><th style="vertical-align:top;" headers="d103402e813-option" id="d103402e863">Available for output</th><td style="vertical-align:top;" headers="d103402e813-desc d103402e863">Unchecked</td></tr></tbody></table>
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d103402e871-option" id="d103402e875"> Resource Type</th>

            <td style="vertical-align:top;" headers="d103402e871-desc d103402e875">Variable</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e871-option" id="d103402e884">API Name</th>

            <td style="vertical-align:top;" headers="d103402e871-desc d103402e884"> frmUserId</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e871-option" id="d103402e893">Description</th>

            <td style="vertical-align:top;" headers="d103402e871-desc d103402e893">Formula to extract user id</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e871-option" id="d103402e902">Data Type</th>

            <td style="vertical-align:top;" headers="d103402e871-desc d103402e902">Text</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e871-option" id="d103402e911">Formula</th>

            <td style="vertical-align:top;" headers="d103402e871-desc d103402e911">
              <p>RIGHT({!input_record.MessagingEndUser.MessagingPlatformKey},
                LEN({!input_record.MessagingEndUser.MessagingPlatformKey}) - FIND("uid:",
                {!input_record.MessagingEndUser.MessagingPlatformKey}) - 3)</p>
            </td>

          </tr>
        </tbody></table>
8. Add elements to the flow for routing to agent.
    1. In the flow setup from the previous step, click the plus icon and add elements as follows, before you save and activate your flow.
        
        Make sure to keep your flow label as Route to Agent.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d103402e940-option" id="d103402e944"> Element Type</th>

            <td style="vertical-align:top;" headers="d103402e940-desc d103402e944">Get Records</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e940-option" id="d103402e953">Label</th>

            <td style="vertical-align:top;" headers="d103402e940-desc d103402e953">Load MU</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e940-option" id="d103402e962">Configuration Details</th>

            <td style="vertical-align:top;" headers="d103402e940-desc d103402e962">
              <div>
                <ul>
                  <li>Salesforce Object: MessagingEndUser</li>

                  <li>Filter: Messaging User ID Equals input_record.MessagingEndUserId</li>

                </ul>
              </div>
            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d103402e982-option" id="d103402e986"> Element Type</th>

            <td style="vertical-align:top;" headers="d103402e982-desc d103402e986">Decision</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e982-option" id="d103402e995">Label</th>

            <td style="vertical-align:top;" headers="d103402e982-desc d103402e995">Is there a contact on MEU?</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e982-option" id="d103402e1004">Configuration Details</th>

            <td style="vertical-align:top;" headers="d103402e982-desc d103402e1004">
              <div>
                <ul>
                  <li>Outcome "Yes" (Do Nothing): input_record.MessagingEndUser.ContactId Is Null
                    False.</li>

                  <li>Default Outcome: Proceed with below</li>

                </ul>
              </div>
            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d103402e1024-option" id="d103402e1028"> Element Type</th>

            <td style="vertical-align:top;" headers="d103402e1024-desc d103402e1028">Assignment <p>Add it at the start of Default Outcome branch of Is there a
                contact on MEU?</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e1024-option" id="d103402e1039">Label</th>

            <td style="vertical-align:top;" headers="d103402e1024-desc d103402e1039">Set userId</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e1024-option" id="d103402e1048">Configuration Details</th>

            <td style="vertical-align:top;" headers="d103402e1024-desc d103402e1048">
              <div>
                <ul>
                  <li>Action: Set userId Equals frmUserId.</li>

                </ul>
              </div>
            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d103402e1066-option" id="d103402e1070"> Element Type</th>

            <td style="vertical-align:top;" headers="d103402e1066-desc d103402e1070">Decision</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e1066-option" id="d103402e1079">Label</th>

            <td style="vertical-align:top;" headers="d103402e1066-desc d103402e1079">Is there a user id</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e1066-option" id="d103402e1088">Configuration Details</th>

            <td style="vertical-align:top;" headers="d103402e1066-desc d103402e1088">
              <div>
                <ul>
                  <li>Outcome "Yes_User": userId Is Null False. </li>

                  <li>Default outcome: Do nothing</li>

                </ul>
              </div>
            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d103402e1108-option" id="d103402e1112"> Element Type</th>

            <td style="vertical-align:top;" headers="d103402e1108-desc d103402e1112">Get Records <p>Add it at the start of the Yes_User branch of Is there a user
                id</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e1108-option" id="d103402e1123">Label</th>

            <td style="vertical-align:top;" headers="d103402e1108-desc d103402e1123">Get User</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e1108-option" id="d103402e1132">Configuration Details</th>

            <td style="vertical-align:top;" headers="d103402e1108-desc d103402e1132">
              <div>
                <ul>
                  <li>Object: User</li>

                  <li>Filter: Id Equals userId.</li>

                </ul>
              </div>
            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d103402e1152-option" id="d103402e1156"> Element Type</th>

            <td style="vertical-align:top;" headers="d103402e1152-desc d103402e1156">Get Records</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e1152-option" id="d103402e1165">Label</th>

            <td style="vertical-align:top;" headers="d103402e1152-desc d103402e1165">Get Contact for User</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e1152-option" id="d103402e1174">Configuration Details</th>

            <td style="vertical-align:top;" headers="d103402e1152-desc d103402e1174">
              <div>
                <ul>
                  <li>Salesforce Object: Contact</li>

                  <li>Filter: Contact Id Equals Get_User.ContactId</li>

                  <li>Store: Id, Name, AccountId.</li>

                </ul>
              </div>
            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d103402e1197-option" id="d103402e1201"> Element Type</th>

            <td style="vertical-align:top;" headers="d103402e1197-desc d103402e1201">Assignment</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e1197-option" id="d103402e1210">Label</th>

            <td style="vertical-align:top;" headers="d103402e1197-desc d103402e1210">Assign User Contact to MEW</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e1197-option" id="d103402e1219">Configuration Details</th>

            <td style="vertical-align:top;" headers="d103402e1197-desc d103402e1219">
              <div>
                <p>Actions:</p>
                <ul>
                  <li>Load_MU.ContactId = contact.Id</li>

                  <li>Load_MU.Name = contact.Name</li>

                  <li>Load_MU.AccountId = contact.AccountId.</li>

                </ul>
              </div>
            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d103402e1241-option" id="d103402e1245"> Element Type</th>

            <td style="vertical-align:top;" headers="d103402e1241-desc d103402e1245"> Update Records <p>Add it to the end of Yes_User branch of Is there a user id
                and to the end of Default Outcome branch of Is there a contact on MEU?</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e1241-option" id="d103402e1256">Label</th>

            <td style="vertical-align:top;" headers="d103402e1241-desc d103402e1256">Update MEU Info</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e1241-option" id="d103402e1265">Configuration Details</th>

            <td style="vertical-align:top;" headers="d103402e1241-desc d103402e1265">
              <div>
                <p>Action: </p>
                <ul>
                  <li>Select : Use the IDs and all field values from a record or record collection </li>

                  <li>Record or Record Collection: Load_MU.</li>

                </ul>
              </div>
            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d103402e1284-option" id="d103402e1288"> Element Type</th>

            <td style="vertical-align:top;" headers="d103402e1284-desc d103402e1288">Route Work</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e1284-option" id="d103402e1297">Label</th>

            <td style="vertical-align:top;" headers="d103402e1284-desc d103402e1297">Route to Auto Agent</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d103402e1284-option" id="d103402e1306">Configuration Details</th>

            <td style="vertical-align:top;" headers="d103402e1284-desc d103402e1306">
              <div>
                <ul>
                  <li>How Many Work Records to Route? : Single</li>

                  <li>Record ID Variable: recordId</li>

                  <li>Service Channel: Messaging</li>

                  <li>Route To: Agentforce Service Agent</li>

                  <li>Agentforce Service Agent: &lt;Name of the Service Agent&gt;</li>

                  <li>Fallback Queue : Select Queue</li>

                  <li>Fallback Queue Id: Messaging Queue</li>

                </ul>
              </div>
            </td>

          </tr>
        </tbody></table>
9. Create an Experience Cloud site.
    1. In the Setup Quick Find, search for Digital Experiences, and under Digital Experiences, select **Settings**.
    2. Select **Enable Digital Experiences**.
    3. Save Your Experience Cloud site’s domain.
        
        For Example, orgfarm-xxxxxxxxxx.test1.my.pc-rnd.site.com
    4. Click **Save**.
10. Create a messaging channel.
    1. In the Setup Quick Find, search for Messaging, and select **Messaging** **Settings**.
    2. Select **New Channel** and click **Start**.
    3. Select **Enhanced Chat**.
    4. For Channel Name, enter Agent Channel.
    5. For Deployment Type, select Web.
    6. For Domain, add the site domain you saved in the previous step.
    7. Click **Next**.
    8. For Routing Type, select Omni-Flow.
    9. For Flow Definition, enter Route to Agent.
    10. For Fallback Queue, enter Messaging Queue.
    11. Save your changes.
    12. Accept the Terms and Conditions.
    13. Select **Add User Verification**.
11. Publish an embedded service deployment.
    
    Create an Embedded Service deployment that can be used to distribute your agent.
    
    1. In the Setup Quick Find, search for and select **Embedded Service Deployments**.
    2. Select Agent\_Channel.
    3. Click **Publish**.
12. Add the agent to your Experience Cloud site.
    1. [Create an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.auto_experience_cloud_create_site.htm&type=5&language=en_US).
    2. From the Experience Builder Components list, select the Embedded Messaging component and drag it onto the footer of the Experience Builder.
    3. On the page, click to highlight the Embedded Messaging component.
    4. Make sure the Embedded Service Deployment, for example, Agent\_Channel, is selected.
    5. Go to Settings on Builder.
    6. Select Security and Privacy.
    7. Change the security level to Relaxed CSP.
    8. Publish your site.
    9. [In the property editor, select Add credential-based user verification](https://help.salesforce.com/s/articleView?id=service.miaw_credential_user_verification_setup.htm&type=5&language=en_US).