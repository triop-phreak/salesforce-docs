---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffa3a7200ee78d1e5b297a1e2eba35e8844c7fc5b6dd45a0811886d7066a6bb7
title: Create a Custom Trunk
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_byoc_create_custom_trunk.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_byoc_create_custom_trunk.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d2a28bce0d2ce7f1e653caacb2e678496977d0fc712abc254db19aa1816763b
description: Set up your voice connection exactly the way you want it, with complete control over trunk configuration, inbound routing, and outbound termination settings.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create a Custom Trunk

Set up your voice connection exactly the way you want it, with complete control over trunk configuration, inbound routing, and outbound termination settings.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11859e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11859e63 ">To set up a trunk:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11859e63 ">
              <p>Agentforce Contact Center Admin (Salesforce Voice) permission set</p>
              <p style="margin-bottom:0;">Learn how to view <a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&amp;language=en_US" target="_blank">permissions in this permission set</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, use Quick Find to open **Trunks**.
2. Click **New Trunk**.
3. Select the trunk type as **Custom**.
4. Under trunk details enter a name for your trunk.
5. For Salesforce Media Region, select a region closest to your carrier.
6. By default, the Protocol is set to Transport Layer Security (TLS) .
7. For **SIP ACL IP Address**, enter the IP addresses or Classless Inter-Domain Routing (CIDR) ranges that your carrier uses to send SIP traffic. Separate multiple entries with commas (for example, 192.168.1.2, 192.168.1.3/24).
8. In the Inbound section, the SIP address is set to sip.salesforce.com. This is the address your carrier must route your inbound calls to. Make a note of this address.
9. Optionally, if you want Salesforce to verify your carrier's identity on inbound calls, turn on Authentication and enter a username and password.
10. In the Outbound section, for **SIP Termination**, add one or more endpoints where Salesforce routes outbound calls. Enter a host (Fully Qualified Domain Name (FQDN) or IP address of your carrier's SIP endpoint) and a port (example, 5060 or 5061). To add more termination endpoints, click ![Icon to add more termination endpoints.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_add_number_icon.png).
11. Optionally, under Custom Headers, add key-value pairs to include in outbound SIP messages. Enter a key (example, X-Client-ID) and a value (for example, CID-99283). To add more headers, click ![Icon to add more key value pairs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_add_number_icon.png).
12. If your carrier requires Salesforce to authenticate for outbound calls, turn on digest authentication and enter the username and password.
13. Click **Submit**.