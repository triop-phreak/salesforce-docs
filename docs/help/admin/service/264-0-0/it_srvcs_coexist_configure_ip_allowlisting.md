---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90c418909d31a45fedf6d6ecc21e0307dcc2a5d0f309f9c8d7fb63df72e04ce3
title: Configure IP Allowlisting for Coexist with ServiceNow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_coexist_configure_ip_allowlisting.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_configure_ip_allowlisting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7282151eb44ffeb14ce14c38ffb01cc149293cc442d7ec1d5108126b4c0da4e8
description: Allow connections from Salesforce and Data 360 to your ServiceNow instance. Complete the required IP allowlisting after provisioning and before configuring Coexist connections or the agent.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Configure IP Allowlisting for Coexist with ServiceNow

Allow connections from Salesforce and Data 360 to your ServiceNow instance. Complete the required IP allowlisting after provisioning and before configuring Coexist connections or the agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d64886e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64886e52 ">To view instance details and configure IP allowlisting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64886e52 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Provision Salesforce and Data 360 before identifying the applicable instances. Work with your ServiceNow or network administrator to update the allowlist that protects your ServiceNow instance.

If your ServiceNow security policy restricts incoming connections, allow the source IP addresses for both the conversational integration and the separate Data 360 connector.

1. For your Salesforce org on Hyperforce, find the source IP ranges in the [Hyperforce IP ranges JSON file](https://ip-ranges.salesforce.com/ip-ranges.json).
    
    Salesforce orgs on Hyperforce use shared IP ranges rather than a dedicated org IP address. Follow the guidance in [Hyperforce IPs to Allow - Sales, Service, Industries, and Tableau Clouds](https://help.salesforce.com/s/articleView?id=003876184&language=en_US&type=1) to select the ranges for your infrastructure provider and IP version and maintain your allowlist.
2. Find the source IP addresses for your Data 360 instance.
    1. In Salesforce, from the gear menu, select **Data Cloud Setup**.
    2. On Data Cloud Setup Home, expand **Your Home Org Details**, and note **Home Org Instance**.
        
        The instance value identifies the instance to match against the IP-address documentation.
    3. Find the source IP addresses for your instance in [IP Addresses Used by Data 360 Services](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5&language=en_US).
        
        For example, if your Home Org instance is `CDP5-AWS-PROD1-USEAST1`, find `prod1` in the SF Region Name column and `us-east-1` in the AWS Region column. Within that region, find `CDP5` in the VPCE ID column. Add all the IP addresses in the corresponding Source IP Addresses entry to your allowlist.
3. Have your ServiceNow or network administrator add both the Salesforce source IP ranges and the Data 360 source IP addresses to the allowlist that protects your ServiceNow instance.
    
    Follow the steps in the ServiceNow documentation for [IP address access control](https://www.servicenow.com/docs/r/platform-security/authentication/t_AccessControl.html).