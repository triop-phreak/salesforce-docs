---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afe10cb66acae98ecb967474991a1daf8816e315125db32b6a4423cc9ba0b5ba
title: Set Up Proactive Notifications for Coexist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_coexist_setup_proactive_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_setup_proactive_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30d4eccc0cc2c258bf76cf92850cfb9ddbc6443daec3d3423576f7becbf9de04
description: Configure Salesforce and ServiceNow to notify employees in Slack or Microsoft Teams when ServiceNow records change.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Set Up Proactive Notifications for Coexist

Configure Salesforce and ServiceNow to notify employees in Slack or Microsoft Teams when ServiceNow records change.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72898e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72898e59 ">To create the Salesforce external client app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72898e59 ">Create, edit, and delete External Client Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72898e59 ">To configure notifications:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72898e59 ">Design Notifications</td>

          </tr>
        </tbody>
      </table>

Complete [Set Up the ServiceNow IT Assistance Agent](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_setup_servicenow_agent.htm&release=264.0.0&type=5 "From Salesforce Go, set up Coexist with ServiceNow to connect ServiceNow, create and activate the ServiceNow IT Assistance Agent, and select service catalog templates to fulfill in Salesforce instead of ServiceNow."), including connecting the agent to Slack or Microsoft Teams. Get admin access to the connected ServiceNow instance.

Use a ServiceNow integration user with the `oauth_admin`, `web_service_admin`, `business_rule_admin`, `itil`, and `snc_basic_auth_api_access` roles and Read access to the `sys_audit` table.

Proactive notifications alert employees about changes to ServiceNow incidents, approvals, and service request items. Salesforce provides the notification templates in an inactive state. Configure the ServiceNow events and select a delivery channel and app before you activate each template.

1. In Salesforce, create an external client app for ServiceNow.
    1. From Setup, open **External Client App Manager**, and then click **New External Client App**.
    2. Enter a name, an API name, and a contact email address. For **Distribution State**, select **Local**.
    3. Select **Enable OAuth** and enter `https://<your-ServiceNow-instance>/oauth_redirect.do` in **Callback URL**.
    4. Add the **Manage user data via APIs (api)** and **Perform requests at any time (refresh\_token, offline\_access)** OAuth scopes.
    5. In **Flow Enablement**, select **Enable Client Credentials Flow**, and create the app.
    6. On the app's **Policies** tab, click **Edit**. Under **OAuth Policies**, select **Enable Client Credentials Flow**.
    7. For **Run As (Username)**, select your Salesforce integration user. For **Permitted Users**, select **Admin approved users are pre-authorized**, and save the policies.
    8. Authorize the Run As user to access the external client app through a profile or permission set. See [Preauthorize User App Access Through External Client App Policies](https://help.salesforce.com/s/articleView?id=xcloud.preauth_user_app_access_through_eca.htm&language=en_US&type=5).
    9. On the app's **Settings** tab, expand **OAuth Settings** and click **Consumer Key and Secret**. Copy the consumer key and consumer secret to a secure location.
2. Register the Salesforce external client app in ServiceNow.
    1. In ServiceNow, under **System OAuth**, open **Application Registry** and create a record that connects to a third-party OAuth provider.
    2. Enter the consumer key as the client ID and the consumer secret as the client secret.
    3. For the default grant type, select **Client Credentials**. Deselect **Public Client**.
    4. Use your Salesforce My Domain URL for the authorization and token endpoints.
        
        The authorization endpoint ends in `/services/oauth2/authorize`. The token endpoint ends in `/services/oauth2/token`.
    5. Save the application registry record.
3. In ServiceNow, follow the steps in [Create a REST message](https://www.servicenow.com/docs/r/api-reference/web-services/t_ConfiguringARESTMessage.html) with these settings to create an outbound REST message that uses the Salesforce OAuth profile.
    1. Set **Endpoint** to your Salesforce My Domain URL and **Authentication Type** to **OAuth 2.0**. Select the Salesforce **OAuth Profile** that you created.
    2. Click **Get OAuth Token** to authorize the connection.
    3. Follow the steps in [Define a REST message HTTP method](https://www.servicenow.com/docs/r/api-reference/web-services/t_DefineAnHTTPMethod.html) to add POST methods for incident, approval, and service request events. Use the service request method for service request item events too.
    4. Configure each POST method with its Salesforce event endpoint and the request body shown here.
        
        Prefix each Salesforce endpoint with your Salesforce My Domain URL.
        
         
        | Event | Salesforce Endpoint |
        | --- | --- |
        | Incident | `/services/data/v68.0/sobjects/ExternalPrvdSnowIncdEvnt` |
        | Approval | `/services/data/v68.0/sobjects/ExternalPrvdSnowAppvlEvnt` |
        | Service request and service request item | `/services/data/v68.0/sobjects/ExtPrvdSnowSvcRqstEvnt` |
        
        Set the `Content-Type` header to `application/json` and use this request body. The business-rule script supplies the variable values.
        
        ```
        {
          "ExternalId": "${external_id}",
          "EventType": "${event_type}",
          "Version": "${version}"
        }
        ```
4. In ServiceNow, create business rules to send incident, approval, service request, and service request item events to Salesforce. Follow the steps in [Create a business rule](https://www.servicenow.com/docs/r/api-reference/business-rules-classic/t_CreatingABusinessRule.html?contentId=afbn6kH7tA1B4zQJx0vQFA) with these Coexist settings.
    1. For the incident rule, in **Table**, select **Incident \[incident\]**.
    2. Select **Active** and **Advanced**.
    3. On the **When to run** tab, set **When** to **after**, and select **Insert** and **Update**.
    4. On the **Advanced** tab, enter this code in **Script**. In each business-rule script, replace `REST_MESSAGE_NAME` and `HTTP_METHOD_NAME` with the names of the REST message and method for that event.
        
        ```
        (function executeRule(current, previous /*null when async*/) {
            try {
                var eventType = (current.sys_mod_count == 0) ? 'Create' : 'Update';
                var r = new sn_ws.RESTMessageV2('REST_MESSAGE_NAME', 'HTTP_METHOD_NAME');
                r.setStringParameterNoEscape('external_id', current.sys_id.toString());
                r.setStringParameterNoEscape('event_type', eventType);
                r.setStringParameterNoEscape('version', current.sys_mod_count.toString());
                r.execute();
            } catch (ex) {
                // Do nothing on exception to fail silently
            }
        })(current, previous);
        ```
    5. Create separate business rules for approvals, service requests, and service request items. Use the same run settings and script with these table and method settings.
        
        - For approvals, select **Approval \[sysapproval\_approver\]** and use the approval POST method.
        - For service requests, select **Request \[sc\_request\]** and use the service request POST method.
        - For service request items, select **Requested Item \[sc\_req\_item\]** and use the service request POST method.
5. Turn on notifications and enable the Slack or Microsoft Teams channel that your company uses. Follow the steps in [Enable IT Notifications](https://help.salesforce.com/s/articleView?id=service.it_srvcs_notif_enable_feature.htm&release=264.0.0&type=5 "Use Salesforce Go to enable and configure notifications for your IT service team and employees.").
6. Configure and activate the ServiceNow notification templates.
    1. For each applicable ServiceNow notification template, click **Edit** and configure the Slack or Microsoft Teams channel and delivery app that your company uses.
        
        For channel configuration and activation steps, see [Configure Notifications for Your IT Teams](https://help.salesforce.com/s/articleView?id=service.it_srvcs_notif_config.htm&release=264.0.0&type=5 "Configure notifications to deliver real-time updates to your teams and employees through Email, In-app, Slack, or Microsoft Teams when specific events occur. Use a simple guided setup to design notifications for different groups of people and types of objects with additional business logic.").
    2. Activate the template.
7. Test the proactive notifications.
    1. In ServiceNow, update an incident, create an approval, update a service request, and update a service request item.
    2. Confirm that each event produces the expected notification in the configured employee channel.

If the OAuth token expires, open the REST message in ServiceNow and click **Get OAuth Token** to get another token.