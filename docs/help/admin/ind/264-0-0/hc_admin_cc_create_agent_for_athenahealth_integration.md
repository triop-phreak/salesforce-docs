---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a009dad22810b785fff2786b29007581ff9295ff87922907ea445cdc7204351
title: Create an Agent to Manage athenahealth Patient Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_cc_create_agent_for_athenahealth_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_cc_create_agent_for_athenahealth_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1e1b79bc7f298d8d926ef290d738c2185b7b2341c1a75b126c995f5b9db74c1
description: To help contact center reps quickly register patients, manage patient data, create patient cases, and create medication requests (prescription refills) in athenahealth, create a contact center agent and then customize the Patient Data Management subagent.
products:
  - Health
release: "264"
---
# Create an Agent to Manage athenahealth Patient Details

To help contact center reps quickly register patients, manage patient data, create patient cases, and create medication requests (prescription refills) in athenahealth, create a contact center agent and then customize the Patient Data Management subagent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud, Universal Credit Metering, and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d125688e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125688e71 ">To build an Agent and manage subagents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125688e71 ">
              <p>Contact Center Agent for Health Cloud</p>
              <p>AND</p>
              <p>Manage AI Agents</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Agentforce Employee Agents</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Enable the athenahealth Integration Client.
    1. In the Available Assets section of the MuleSoft Direct page, select **Enable** for the athenahealth Integration Client.
    2. Enter a name, and select a business group, environment, and deployment target.
    3. Select **Next**.
    4. Enter your athenahealth Base URL, athenahealth Client Secret, and athenahealth Client ID.
    5. Enter a boolean value in Ignore Schedulable Permissions.
    6. Select **Proceed**.
    7. View the athenahealth Integration Client app from MuleSoft Exchange and make note of the username and password, and app URL. You’ll need them when you create named credentials.
2. Enable the Generic FHIR Client.
    1. In the Available Assets section of the MuleSoft Direct page, select **Enable** for the Generic FHIR Client.
    2. Enter a name, and select a business group, environment, and deployment target.
    3. Select **Next**.
    4. Select **Client Credentials**.
    5. Enter your athenahealth information in the Base URL, Token URL, Client Secret, and Client ID fields.
    6. Create an additional parameter for the athenahealth Practice ID.
        
        To do this, add an additional configuration parameter named "ah-practice" and set its value to the assigned practice ID. For example: a-195900.E-3778. athenahealth APIs are scoped by practice, and the ah-practice parameter determines the practice with which the Generic FHIR Client communicates.
    7. Select **Proceed**.
    8. View the Generic FHIR Client app from MuleSoft Exchange and make note of the username and password. You’ll need them when you create named credentials.
3. Create a named credential.
    1. From Setup, in the Quick Find box, enter Named Credential, and then select **Named Credential**.
    2. Select **New**.
    3. Enter a label and name.
    4. In the URL field, enter the Generic FHIR Client app URL.
    5. In the External Credential field, select the external credential created in step 3.
    6. Save your work.
    7. Create two custom headers with these values:
        
         
        | Name | Value |
        | --- | --- |
        | skipValidation | true |
        | baseUrl | Your athenahealth Integration Client app URL |
4. Create an external credential.
    1. From Setup, in the Quick Find box, enter Named Credential, and then select **Named Credential**.
    2. Select **External Credentials**, and then select **New**.
    3. Enter a label and name, and then select **Basic Authentication** in the Authentication Protocol field.
    4. Save your work.
    5. Create two principals with these values:
        
           
        | Parameter Name | Identity Type | Username | Password |
        | --- | --- | --- | --- |
        | authentication | Named Principal | Your Generic FHIR Client app username | Your Generic FHIR Client app password |
        | accesstoken | Named Principal | Your athenahealth Integration Client app username | Your athenahealth Integration Client app password |
    6. Enable the accesstoken and authentication External Credential Principals for the System Administrator profile.
5. [Set Up Agentforce for Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_admin_cs_set_up_agentforce_for_contact_center.htm&release=264.0.0&type=5 "To help contact center reps deliver efficient patient interactions by using Agentforce, enable the required settings and set up Agentforce for Provider Contact Center."). Set the Named Credential field to the named credential created in step 4.
6. Create an [Agent for Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_admin_cs_create_an_agent_for_contact_center.htm&release=264.0.0&type=5 "Use the Agentforce Employee Agent template to create an agent to unlock the power of Agentforce for your provider contact center reps. Add contact center specific subagents to the agent to help contact center reps manage patient interactions with real-time access to patient data.").
7. [Customize the Patient Data Management subagent](https://help.salesforce.com/s/articleView?id=ind.hc_admin_contact_center_topic_patient_data_mgmt_custmstn.htm&release=264.0.0&type=5 "Customize the Patient Data Management subagent to gather the patient data required by athenahealth from the user.") to gather the patient data required by athenahealth from the user.