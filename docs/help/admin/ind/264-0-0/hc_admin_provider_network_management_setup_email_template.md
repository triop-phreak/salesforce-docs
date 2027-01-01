---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37eb43414d8d3ef142ca6a227f01b503529657f4cc7f6739af5a2138441504f4
title: Configure an Email Template for Your Provider Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_setup_email_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_setup_email_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e199d3baf4121447000c7a9568a4aa3f32bd898431fc7256bf5cb8a33221b386
description: Use email templates to save time and standardize the emails that you send to your users. Set up an email template to define the format for the welcome email that you send to new provider users who are ready to start the credentialing process. The email contains the login details for the provider to access the portal and fill out the credentialing application form.
products:
  - Health
release: "264"
---
# Configure an Email Template for Your Provider Experience Cloud Site

Use email templates to save time and standardize the emails that you send to your users. Set up an email template to define the format for the welcome email that you send to new provider users who are ready to start the credentialing process. The email contains the login details for the provider to access the portal and fill out the credentialing application form.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and
                Health Cloud for Experience Cloud Sites</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d126596e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126596e66 ">To create and send email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126596e66 ">Lightning Experience User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126596e66 ">To update email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126596e66 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Email, and click **Classic Email Templates**.
2. Click **New Template**.
3. Select **Custom (without using Classic Letterhead)**, and click **Next**.
4. In the Email Template Information section, do the following:
    1. Retain the values for Folder and Encoding.
    2. Select **Available for Use**.
    3. Enter the name and subject for the email template.
    4. Click **Next**.
5. Verify that **Contact Fields** is selected from the Select Field Type dropdown.
6. Enter the email body in the HTML Body field, and click **Next**. Here’s a sample that you could use.
    
    Hi {!Receiving\_User.Name},
    
    <br/><br/>
    
    Welcome to the {!Community\_Name}. We’re excited to have you start your journey with us!
    
    <br/><br/>
    
    You now need to go through our credentialing process as a next step. To do this, log in to the {!Community\_Name} and fill out the credentialing application.
    
    <br/><br/>
    
    Here’s the username to log into the portal:<br/>
    
    Username: {!Receiving\_User.Username}<br/>
    
    Password: <a href="https://help.salesforce.com/s/%7B!Community/_Url%7D"> Click Here </a> to set your password.
    
    <br/><br/>
    
    Questions? Reach us at {!Organization.Phone}.<br/><br/>
    
    Thank you, <br/>
    
    {!Organization.Name}
7. Leave the **Text Body** field blank, and click **Save**.
8. From Setup, go to Digital Experiences, and click **All Sites**.
9. Click **Workspaces** next to your Experience Cloud site for providers.
10. Go to Administration and select **Emails**.
11. Enter the sender’s name and email address, and select **Send welcome email**.
12. Search and select the email template you just configured for the provider site from the **Welcome New Member** dropdown.
13. Save your changes.