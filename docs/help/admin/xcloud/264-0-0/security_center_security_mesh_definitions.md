---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a895a85e5b64e8ed4d18e9c305cfbd80b8126b8ab66c212124abe54489528c5
title: Set Up the Security Mesh Signal Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_security_mesh_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_security_mesh_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cde803c7251a6cf2bb6fe9494afa073abe31508d71b53f4ef06a70c2519194b9
description: To specify the pipelines that send security-related data to Security Mesh, configure signal definitions. This step initiates the automated background tasks that ingest and standardize your data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Set Up the Security Mesh Signal Definitions

To specify the pipelines that send security-related data to Security Mesh, configure signal definitions. This step initiates the automated background tasks that ingest and standardize your data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Security Center license and Data 360</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Monitoring data usage requires the Event Monitoring add-on subscription.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d73341e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73341e80 ">To view Security Center pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73341e80 ">View Security Center Pages</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73341e80 ">To create and edit security policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73341e80 ">Manage Security Center</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73341e80 ">To access Data 360 data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73341e80 ">Access Data 360 Setup Menu</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73341e80 ">To access Event Monitoring data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73341e80 ">View Event Log Files</td>

          </tr>
        </tbody>
      </table>

In Data Cloud Setup, go to [Feature Manager](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5&language=en_US) and enable the **Connectors** feature.

Security Mesh connectors require a separate third-party subscription, where applicable. For example, the Slack Audit Logs signal definition requires Slack Enterprise Grid.

1. From the Configuration tab, under **Security Mesh**, select **Signal Definitions**, and then select **New Signal Definition**.
2. Select the type of signal definition to add, and then click **Next**.
3. Select a connector from the list, or click **New Connector** and follow the prompts. If you create a connector, click **Test Connection** to confirm that Security Mesh connects with the source.
    
    Some signal types use a built-in webhook and don't require a connector, in which case this step is skipped.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)
    
    Tip If you're adding an Okta connector, optionally estimate your data volume before you connect. See [Estimate Okta Event and User Volume for Security Mesh](https://help.salesforce.com/s/articleView?id=xcloud.security_center_security_mesh_okta_estimate.htm&release=264.0.0&type=5 "Read Okta System Log event and user counts in the Okta Admin Console to calculate a daily average and expected monthly volume for Security Mesh.").
4. Click **Next**.
5. Enter a name for your signal definition.
6. Click **Submit**.
7. Repeat these steps for each signal definition you want to set up.
    
    The signal definitions appear in a grid in the Signal Definitions section. A signal definition's status changes to Active when its pipeline is set up and Security Mesh is ingesting data from that source.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note After you click **Submit**, Security Mesh automatically handles background tasks, such as data ingestion, standardization, and analytics modeling. Monitoring these tasks isn’t necessary, but to follow along, you can view real-time status updates in **Setup** | **App Hub** | **Monitor**.

After setup, you can manage individual signal definitions from their row menu in the Signal Definitions grid.

Now that you've configured your environment and established your signal definitions, view the Security Mesh insights from the left-hand navigation menu. Monitor your security landscape through unified dashboards that highlight trends, anomalies, and suspicious activity. Use these pre-built insights to streamline your security analysis and investigate specific threats.

- **[Okta Usage Estimation for Security Mesh](https://help.salesforce.com/s/articleView?id=xcloud.security_center_security_mesh_okta_usage.htm&release=264.0.0&type=5)**  
    Understand how Okta System Log events and Okta user counts contribute to data ingestion volume in Security Mesh before you configure the Okta connector.
- **[Estimate Okta Event and User Volume for Security Mesh](https://help.salesforce.com/s/articleView?id=xcloud.security_center_security_mesh_okta_estimate.htm&release=264.0.0&type=5)**  
    Read Okta System Log event and user counts in the Okta Admin Console to calculate a daily average and expected monthly volume for Security Mesh.

#### See Also

- [CrowdStrike Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-crowdstrike-connector.html)
- [DigitSec Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-digitsec-connector.html)
- [Okta Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-okta-connector.html)