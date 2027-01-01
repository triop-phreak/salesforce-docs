---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6d0001cb91dae815ff49abdc4094398f144d9d93d25f7af71b99454c09ffc1c
title: Set Up FinServ Package Financial Advisor Assistance (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agents_finserv_fin_advisor_asst_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agents_finserv_fin_advisor_asst_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31822873667e44cf69925eaab4fd40647dbe1b1ac9b66309347849d78b7397c3
description: Assign permissions, confirm Financial Services Managed Package is installed, install Unmanaged Package.
products:
  - Financial Services
release: "264"
---
# Set Up FinServ Package Financial Advisor Assistance (Managed Package)

Assign permissions, confirm Financial Services Managed Package is installed, install Unmanaged Package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39826e71">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39826e71 ">To use <span>Financial Services Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39826e71 ">
              <p>Financial Services Cloud Extension</p>
              <p>OR</p>
              <p>FSC Foundation</p>
              <p>OR</p>
              <p>FSC
                Sales</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39826e71 ">To use FinServ Package Financial Advisor Assistance:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39826e71 ">
              <p>Einstein for Financial Services user permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Advisor Assistance setting</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39826e71 ">To use Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39826e71 ">Agent Platform Builder permission set</td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39826e71 ">To run Prompt Templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39826e71 ">Execute Prompt Templates user permission</td>

          </tr>
        </tbody>
      </table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. Assign Agentforce, Financial Services Cloud, Agentforce, and Prompt Template permissions.
2. Confirm that the Financial Services Cloud (FSC) package is installed.
3. [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
4. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US).
5. Turn on account to contact relationship.
    1. In Setup, find and select **Account Settings**.
    2. In the Contacts to Multiple Accounts Settings section, select **Allow users to relate a contact to multiple clients & prospects**.
    3. Save your changes.
6. Install the Financial Services Agents Unmanaged Package.
    
    Provides Agentforce assets for use with the Financial Services Cloud Managed Package.
    
    1. Enter the URL for the package into your browser navigation bar, and then press Enter.
        
        [https://login.salesforce.com/packaging/installPackage.apexp?p0=04ta500000BvTBp](https://login.salesforce.com/packaging/installPackage.apexp?p0=04ta500000BvTBp)
    2. Enter your Salesforce user credentials.
    3. Select an audience.
    4. Click **Install**.
    5. To confirm the installation of the unmanaged package, from Setup, find and select **Installed Packages**, and then look for Financial Services Agents Unmanaged Package.