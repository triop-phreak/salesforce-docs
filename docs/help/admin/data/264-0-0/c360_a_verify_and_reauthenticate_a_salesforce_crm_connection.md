---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 028ad8525cc7b1b566000135f1caea99718b0bd28e4d449e7a330df379afe428
title: Verify and Reauthenticate a Salesforce CRM Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_verify_and_reauthenticate_a_salesforce_crm_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_verify_and_reauthenticate_a_salesforce_crm_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acad450c9ee914e51f82b4237b06b0147d6afd065ca8c0ab83c029960a4d1bec
description: Verify your Salesforce CRM connection trust and re-authenticate if disruption was caused by a sandbox refresh, or if trust relationship between the home org CRM connection and Data 360 is broken. If your Salesforce org has a CRM connection to a sandbox org, and that sandbox has recently refreshed, the refresh process generates a new Org ID for the sandbox org that conflicts with the Org ID associated with the existing connection. Because Data 360 can’t establish trust with the refreshed sandbox, the connection to Data 360 is disrupted and requires reauthentication. When the connection is disrupted, data streams associated with it can encounter errors, including deployment failures for new streams and errors within the stream’s refresh history.
products:
  - Data 360
release: "264"
---
# Verify and Reauthenticate a Salesforce CRM Connection

Verify your Salesforce CRM connection trust and re-authenticate if disruption was caused by a sandbox refresh, or if trust relationship between the home org CRM connection and Data 360 is broken. If your Salesforce org has a CRM connection to a sandbox org, and that sandbox has recently refreshed, the refresh process generates a new Org ID for the sandbox org that conflicts with the Org ID associated with the existing connection. Because Data 360 can’t establish trust with the refreshed sandbox, the connection to Data 360 is disrupted and requires reauthentication. When the connection is disrupted, data streams associated with it can encounter errors, including deployment failures for new streams and errors within the stream’s refresh history.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d109599e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109599e77 ">To reauthenticate a connection</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109599e77 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;"><span>Data 360</span> Architect permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

- To verify the connection’s trust, you can initiate a row-level action on the connection record on the Salesforce CRM page and follow Data 360’s on-screen instructions if reauthentication is needed. Reauthenticating the connection updates the connection record’s Org ID to match the refreshed sandbox’s Org ID and restores full connection functionality. After reauthenticating, you can create new data streams and data action targets as normal.
- Reauthentication also automatically connects existing data action targets to the refreshed sandbox and enables existing data streams to resume data ingestion from the refreshed sandbox.
- Authenticating a Salesforce CRM connection associated with a Data 360 One companion connection requires assistance from Support.

1. In Data 360, select **Setup** and select **Data 360 Setup**.
2. Under **Salesforce Integrations**, select **Salesforce CRM**.
3. Go to the connection for which you want to verify trust, and click the row-level action **Verify Connection**. In **Review and Activate**, Data 360 lists data streams in **Needs Activation** status if there are any. Review the list, click **Next** and then **Activate**.
4. Follow the on-screen instructions to perform any other action, depending on the status of the org associated with this connection, and whether it’s a sandbox org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109599e189">connection status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109599e192">action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="connection status" class="slds-cell-wrap" style="vertical-align:top;" headers="d109599e189 ">The connection is associated with a Salesforce CRM production or development org, and
              has trust issues. Its status updates to <strong>Needs Reauthentication</strong>. </td>

            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d109599e192 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_disconnect_a_salesforce_crm_connection.htm&amp;type=5&amp;language=en_US" target="_blank">Disconnect</a> the production org.</li>

                <li><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&amp;type=5&amp;language=en_US" target="_blank">Set up a new Salesforce CRM org connection</a>.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="connection status" class="slds-cell-wrap" style="vertical-align:top;" headers="d109599e189 ">The connection is associated with a Salesforce CRM home org and has trust issues. Its
              status updates to <strong class="uicontrol">Needs Reauthentication</strong>.</td>

            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d109599e192 ">On the connection record, click the row-level action <strong class="uicontrol">Reauthenticate
                Connection</strong>. In <strong class="uicontrol">Review and Activate</strong>, see which data
              streams need activation, click <strong class="uicontrol">Next</strong> and then
              <strong class="uicontrol">Activate</strong>. Data 360 checks your data stream permissions. If some of
              them are missing, <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_crm_enable_object_and_field_permissions.htm&amp;language=en_US" target="_blank">enable the permissions</a> or continue to activate only the eligible
              ones. You can also click <strong class="uicontrol">Skip Checks</strong> to bypass the field-permission
              check. Skipping the checks activates only the data streams that are ready to activate
              without any permission issues, while the activation of other data streams may fail. Data 360
              then reauthenticates the connection and updates its status to
              <strong class="uicontrol">Active</strong>.
            </td>

          </tr>
          <tr class="">
            <td data-label="connection status" class="slds-cell-wrap" style="vertical-align:top;" headers="d109599e189 ">The connection is associated with a Salesforce CRM sandbox org and has trust issues.
              This indicates that the sandbox has been refreshed. The connection status updates to
              <strong>Needs Reauthentication</strong> and a modal opens, indicating that the connection to the
              sandbox needs to be reauthenticated.
            </td>

            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d109599e192 ">
              <ul>
                <li>Locate the newly refreshed sandbox's credentials (see tip below).</li>

                <li>Click <strong class="uicontrol">Reauthenticate</strong> on the modal to get redirected to the login
                  screen, or return to the Salesforce CRM Connection page and use the row-level action
                  Reauthenticate Connection on the connection record.</li>

                <li>Log in using the credentials of the newly refreshed sandbox.</li>

                <li>Confirm reauthentication by entering the Data 360 org identifier. You can find this ID
                  on the modal under <strong class="uicontrol">Data 360 Org Details</strong>. This specifies which Data
                  360 org retrieves data from your source org. After confirming, check the checkbox to agree
                  to reauthenticate the connection and click <strong class="uicontrol">Reautheticate
                    Connection</strong>.</li>

                <li>In <strong class="uicontrol">Review and Activate</strong>, see which data streams need activation,
                  click <strong class="uicontrol">Next</strong> and then <strong class="uicontrol">Activate</strong>. Data 360
                  checks your data stream permissions. If some of them are missing, <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_crm_enable_object_and_field_permissions.htm&amp;language=en_US" target="_blank">enable the permissions</a> or continue to activate only the eligible
                  ones. You can also click <strong class="uicontrol">Skip Checks</strong> to bypass the field-permission
                  check. Skipping the checks activates only the data streams that are ready to activate
                  without any permission issues, while the activation of other data streams may fail. Data
                  360 then reauthenticates the connection and updates its status to
                  <strong class="uicontrol">Active</strong>.
                </li>

                <li>Note that if the refreshed sandbox connection doesn’t have an alias, to maintain
                  consistent stream naming following the sandbox refresh, this connection's alias is set to
                  the original Org ID. When you reauthenticate, the connection is assigned the refreshed
                  sandbox's new Org ID, while the alias remains as the original Org ID.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="connection status" class="slds-cell-wrap" style="vertical-align:top;" headers="d109599e189 ">The connection is associated with a <span>Data 360</span> One companion
              org.</td>

            <td data-label="action" class="slds-cell-wrap" style="vertical-align:top;" headers="d109599e192 ">
              <ul>
                <li>Ask your Salesforce Account Representative to disconnect the associated <span>Data 360</span> One org.</li>

                <li>After <span>Data 360</span> One is disconnected, return to the Salesforce CRM
                  Connection page and reauthenticate this sandbox connection using the
                  <strong class="uicontrol">Reauthenticate Connection</strong> row-level action.
                </li>

                <li>In <strong class="uicontrol">Review and Activate</strong>, see which data streams need activation,
                  click <strong class="uicontrol">Next</strong> and then <strong class="uicontrol">Activate</strong>. Data 360
                  checks your data stream permissions. If some of them are missing, <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_crm_enable_object_and_field_permissions.htm&amp;language=en_US" target="_blank">enable the permissions</a> or continue to activate only the eligible
                  ones. You can also click <strong class="uicontrol">Skip Checks</strong> to bypass the field-permission
                  check. Skipping the checks activates only the data streams that are ready to activate
                  without any permission issues, while the activation of other data streams may fail. Data
                  360 then reauthenticates the connection and updates its status to
                  <strong class="uicontrol">Active</strong>.
                </li>

                <li>After the CRM connection to the newly refreshed sandbox is reaauthenticated, <a href="https://help.salesforce.com/s/articleView?language=en_US&amp;id=data.c360_a_companion_connection_setup.htm&amp;type=5" target="_blank">Set up </a> a new <span>Data 360</span> companion
                  connection for the refreshed sandbox on the <span>Data 360</span> One page.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

After you perform the required steps, your Salesforce CRM connection is verified and authenticated, and you can proceed to use it.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip

**How to find your sandbox’s credentials**

In the org where your sandbox was created, go to **Setup** > **Sandboxes**.

![The Sandboxes table in your org](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_sandbox_1.png)

Find the username of the newly refreshed sandbox, which consists of the parent org’s username and the appended sandbox org name. For example, if the parent org’s username is epic.out.a865f8b0263c@orgfarm.salesforce.com, and the sandbox name is sbjuly30, then the username of the sandbox is epic.out.a865f8b0263c@orgfarm.salesforce.com.sbjuly30. The password is the same as the parent org’s.

![Sandbox credentials](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Sandbox_credentials_2.png)