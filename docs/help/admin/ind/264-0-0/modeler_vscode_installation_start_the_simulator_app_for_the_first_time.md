---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffb105a63213aa0c077047296bf826d6cd6cfd557fb6bc56775640e376924804
title: Start the Simulator App for the First Time
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_installation_start_the_simulator_app_for_the_first_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_start_the_simulator_app_for_the_first_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c468ab8e480a8a04846516547159fb7060dcb8963a79a9f22ca67eb8502df812
description: After you create the Modeler workspace and generate a successful build in VS Code based Modeler, launch the simulator UI of the mobile app. Test the Consumer Goods Cloud offline mobile app as it appears on one of the available target platforms on a tablet or mobile phone.
products:
  - Consumer Goods
release: "264"
---
# Start the Simulator App for the First Time

After you create the Modeler workspace and generate a successful build in VS Code based Modeler, launch the simulator UI of the mobile app. Test the Consumer Goods Cloud offline mobile app as it appears on one of the available target platforms on a tablet or mobile phone.

### Required Editions

The URL `http://localhost:3000` is added to the CORS allowed list in your Salesforce org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55835e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55835e69 ">To start the server</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55835e69 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

1. Open the `config.json` file at `$workspace/appl/config`. and then enter your consumer key in the `sfConsumerKey` field: `"application": { "sfConsumerKey": "consumer_key_value" },` .
    
    This is a required one time configuration to be set after you create the Modeler workspace. For instructions on obtaining the consumer key, see [Configure Mobile Settings](https://help.salesforce.com/s/articleView?id=ind.se_task_create_mobile_settings.htm&type=5&language=en_US).
2. Generate the runtime artifacts. Run `sf modeler workspace build`.
3. To start the local server for your simulator, run the `sf modeler workspace server start` command in your Modeler workspace .
4. To view the simulated UI, open the URL [http://localhost:3000/framework/index.html?desktop](http://localhost:3000/framework/index.html?desktop) in a Google Chrome browser in incognito mode. The Downloading data page showing different sync stages opens.
    
    Alternatively, open the URL that’s available in the server logs.
    
    When you start the local server to invoke the simulator app, if the default port 3000 is occupied by another process, the server fails to start with the EADDRINUSE error. You should terminate that process and run the command again.

Log in and authenticate to your Salesforce org as a sales rep and allow the synchronization process to complete. On successful synchronization, the simulator app shows the landing screen of the CG Cloud offline mobile app.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_important.png)

Important Use only one instance of the Chrome browser in incognito mode and connect to a single org as a valid user at a time to avoid authentication mismatch or other errors.

You can run the simulation app in offline mode for subsequent use. Use the simulator in offline mode if you don’t need additional data, the last synced data in the simulated app is sufficient for testing purposes, for example. To launch the simulator app in offline mode, perform a complete sync first and then open the local host URL appended with `&forceOffline`. For example, [http://localhost:3000/framework/index.html?desktop&forceOffline](http://localhost:3000/framework/index.html?desktop&forceOffline)