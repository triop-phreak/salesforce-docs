---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0609502f4fa401549d57b4690edef9b0333faa10fd5d84bdbb59bc6a2dd09d28
title: Visualize Disease Transmission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_user_disease_surveillance_visualize_disease_transmission.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_user_disease_surveillance_visualize_disease_transmission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd59196e56431d4d34b95bb604c07c4f6a4243895533cf46047d45c6886b440b
description: Epidemiologists can identify and manage disease spread by viewing contact tracing diagrams on Account record pages. Visualize how one case connects to others, uncover exposure links, and make containment decisions faster.
products:
  - Health
release: "264"
---
# Visualize Disease Transmission

Epidemiologists can identify and manage disease spread by viewing contact tracing diagrams on Account record pages. Visualize how one case connects to others, uncover exposure links, and make containment decisions faster.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d233963e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233963e66 ">To view the Account Contact Relation graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233963e66 ">
              <p>Health Cloud Foundation</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Starter</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note To view the disease transmission graph, you must have view access to the Contact Encounter and Contact Encounter Participant objects.

1. From the App Launcher, find and select **Account**.
2. Select an account to view the transmission chain.
3. Click **Contact Tracing**.
    
    The arc diagram shows how accounts and contacts are connected.