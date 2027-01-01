---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c28a55624df0b37f804686c438d00e73a76fff2be0daa940e406f5dc41d0a56
title: Connect Your External Apps to Salesforce Suites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/add_a_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.add_a_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87e7c104a05cbaf2aa65cbdf76300a24be7552ff6031adfb3000aef938c52a18
description: Before you can sync your data between Salesforce and external apps, establish a connection to the app.
products:
  - Cross Cloud
release: "264"
---
# Connect Your External Apps to Salesforce Suites

Before you can sync your data between Salesforce and external apps, establish a connection to the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong> and <strong>Pro Suite</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3592e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3592e66 ">To add a connection to an external app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3592e66 "><strong>Admin</strong> user profile</td>

          </tr>
        </tbody>
      </table>

Your setup path depends on whether you start from a prebuilt flow template. Follow the path that matches your integration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_note.png)

Note Before you begin, make sure that you have administrator login credentials for the external app that you're connecting to.

## Set Up a Connection by Using a Prebuilt Template

Use this path when you connect to an app that offers a prebuilt template, such as Google Sheets, HubSpot, Jira, QuickBooks Online, or Zendesk.

1. Add a connector to your external app with the guided wizard.
    
    See [Add a Connector to an External App With the Guided Wizard](https://help.salesforce.com/s/articleView?id=xcloud.add_a_connection_guided_wizard.htm&release=264.0.0&type=5 "Connect to an external app by using the guided connection wizard.").
2. Set your flow's input values for Jira and Google Sheets integrations.
    
    See [Set the Flow Input Values for Jira and Google Sheets Integrations](https://help.salesforce.com/s/articleView?id=xcloud.add_a_connection_edit_input_values.htm&release=264.0.0&type=5 "To finish setting up a Jira or Google Sheets flow, set its input values in Flow Builder so Salesforce knows exactly what data to sync.").
3. Turn on the flow so that your data starts syncing.
    
    See [Activate the Flow in Flow Builder](https://help.salesforce.com/s/articleView?id=xcloud.add_a_connection_activate_flow.htm&release=264.0.0&type=5 "Before you can sync your data between Salesforce Suites and your external apps, activate your flow in Flow Builder.").
4. Turn off a flow when you no longer need it, if applicable.
    
    See [Deactivate a Flow in Flow Builder](https://help.salesforce.com/s/articleView?id=xcloud.add_a_connection_deactivate_flow.htm&release=264.0.0&type=5 "To turn off a flow, deactivate it in Flow Builder.").

If your flow uses custom fields, grant profile access so that your users can see the fields on their record pages. See [Grant Profile Access to Custom Fields](https://help.salesforce.com/s/articleView?id=xcloud.add_a_connection_profile_access.htm&release=264.0.0&type=5 "If your flow uses custom fields, grant field-level access so that users assigned to a profile can see the fields on their record pages.").

## Set Up a Connection Without a Template

Use this path to build a flow from scratch when connecting to an app that doesn't offer a prebuilt template.

1. Add a connector to your external app without the guided wizard.
    
    See [Add a Connector to an External App Without the Guided Wizard](https://help.salesforce.com/s/articleView?id=xcloud.add_a_connection_no_wizard.htm&release=264.0.0&type=5 "Connect to an external app by using direct configuration.").
2. Build a flow to move data between Salesforce and your external app.
    
    See [Build a Flow to Move Your Data](https://help.salesforce.com/s/articleView?id=xcloud.build_a_flow_to_move_your_data.htm&release=264.0.0&type=5 "Set up the triggers and actions that move data between Salesforce Suites and your connected external app.").
3. Turn on the flow so that your data starts syncing.
    
    See [Activate the Flow in Flow Builder](https://help.salesforce.com/s/articleView?id=xcloud.add_a_connection_activate_flow.htm&release=264.0.0&type=5 "Before you can sync your data between Salesforce Suites and your external apps, activate your flow in Flow Builder.").
4. Turn off a flow when you no longer need it, if applicable.
    
    See [Deactivate a Flow in Flow Builder](https://help.salesforce.com/s/articleView?id=xcloud.add_a_connection_deactivate_flow.htm&release=264.0.0&type=5 "To turn off a flow, deactivate it in Flow Builder.").

If your flow uses custom fields, add them to your page layout and grant profile access so that your users can see the fields on their record pages. See [Add Custom Fields to Your Page Layout](https://help.salesforce.com/s/articleView?id=xcloud.add_a_connection_custom_fields_layout.htm&release=264.0.0&type=5 "If your flow uses custom fields, add them to your record page layout so that your users can see them. For example, if you created a custom Jira Status field that belongs on the Case page, use Lightning App Builder to add it to that page layout.") and [Grant Profile Access to Custom Fields](https://help.salesforce.com/s/articleView?id=xcloud.add_a_connection_profile_access.htm&release=264.0.0&type=5 "If your flow uses custom fields, grant field-level access so that users assigned to a profile can see the fields on their record pages.").