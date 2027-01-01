---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65b4643f81c2063e3eba07d0b0681094c296ccc4d6ee908a274d091f149319fc
title: Setup and Configuration of Slack for Complaint Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_setup_config_slack_for_complaints.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_config_slack_for_complaints.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2602679cbe2e36fc66def25252213b9adddd1d0291089ee2c89d2b19d2a9ad2b
description: To collaborate on public complaints data in Slack and quickly resolve customer issues, set up and configure Slack app for public complaints.
products:
  - Financial Services
release: "264"
---
# Setup and Configuration of Slack for Complaint Alerts

To collaborate on public complaints data in Slack and quickly resolve customer issues, set up and configure Slack app for public complaints.

Before you get started, understand the end-to-end workflow and the key steps involved.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:16.869095816464238%">
        <col style="width:49.79757085020243%">
        <col style="width:13.495276653171393%">
        <col style="width:19.838056680161944%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119580e43">Step</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119580e46">Action</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119580e49">Who</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119580e52">Where</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e43 ">1</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e46 ">
            <p>Prepare your Salesforce org</p>
            <ul>
              <li>Set up Complaint Management</li>

              <li>Assign Slack permissions to users</li>

              <li>Install the Salesforce for Slack app in your Salesforce org</li>

            </ul>
          </td>

          <td data-label="Who" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e49 ">Salesforce Admin</td>

          <td data-label="Where" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e52 ">Salesforce org</td>

        </tr>
        <tr class="">
          <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e43 ">2</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e46 ">Request a connection to Salesforce org from Slack</td>

          <td data-label="Who" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e49 ">Slack Admin</td>

          <td data-label="Where" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e52 ">Slack Workspace</td>

        </tr>
        <tr class="">
          <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e43 ">3</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e46 ">Approve the Salesforce org connection request</td>

          <td data-label="Who" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e49 ">Salesforce Admin</td>

          <td data-label="Where" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e52 ">Salesforce org</td>

        </tr>
        <tr class="">
          <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e43 ">4</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e46 ">Activate the Salesforce connection in Slack</td>

          <td data-label="Who" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e49 ">Slack Admin</td>

          <td data-label="Where" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e52 ">Slack Workspace</td>

        </tr>
        <tr class="">
          <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e43 ">5</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e46 ">Use the prebuilt flow template to configure complaint alerts</td>

          <td data-label="Who" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e49 ">Salesforce Admin</td>

          <td data-label="Where" class="slds-cell-wrap" style="vertical-align:top;" headers="d119580e52 ">Salesforce org</td>

        </tr>
      </tbody>
    </table>

1. **[Prepare Your Salesforce Org for Complaint Alerts on Slack](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_complaint_mgmt_prepare_org.htm&release=264.0.0&type=5)**  
    Set up Complaint Management, assign the required permission sets, and install Salesforce for Slack to set up and configure Slack for complaint alerts.
2. **[Request a Salesforce Connection in Slack](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_complaint_mgmt_setup_slack.htm&release=264.0.0&type=5)**  
    Connect your Salesforce org to Slack. When you request a Salesforce connection in Slack, you can choose how your members’ Slack and Salesforce accounts are connected. You can automatically configure member accounts by using email or SAML NameID fields.
3. **[Approve Salesforce Org Connection Request from Slack](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_complaint_mgmt_approve_connection_request.htm&release=264.0.0&type=5)**  
    To ensure secure data sharing between Salesforce and Slack platforms, review and authorize requests to link your Salesforce organization with Slack.
4. **[Activate Salesforce Connection in Slack](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_complaint_mgmt_activate_connection_in_Slack.htm&release=264.0.0&type=5)**  
    After your Salesforce admin has approved the connection request from Slack, finalize and activate the connection within your Slack workspace to complete the Slack to Salesforce integration process.
5. **[Configure Complaint Alerts on Slack by Using the Prebuilt Flow Template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_complaint_mgmt_customize_flow_for_slack_alerts.htm&release=264.0.0&type=5)**  
    Create a flow by using the prebuilt flow template, Send Slack Notification to Complaint Owner. Customize the flow according to your business requirements.