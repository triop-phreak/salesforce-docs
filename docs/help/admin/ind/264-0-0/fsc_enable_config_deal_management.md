---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0e20847cc4aeabd9995fda313f717c11ca49587ef39b6d682c159fc5247f8dc
title: Enable and Configure Financial Deals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_enable_config_deal_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_enable_config_deal_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e142c320a209ca0af3d7a6756068e991a8a1c19de334ef2706ae0eb74da7d726
description: To enable the financial deal management feature in your Salesforce org, enable the Deal Management setting.
products:
  - Financial Services
release: "264"
---
# Enable and Configure Financial Deals

To enable the financial deal management feature in your Salesforce org, enable the Deal Management setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have <span>Financial Services Cloud</span> enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104579e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104579e66 ">To enable and configure financial deals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104579e66 ">
              <p dir="ltr">Financial Services Cloud Extension OR FSC Sales</p>
              <p dir="ltr">AND</p>
              <p style="margin-bottom:0;" dir="ltr">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Enable the Deal Management setting.
    1. From Setup, in the Quick Find box, enter Deal Management, and then select **Deal Management Settings**.
    2. Select **Deal Management**.
2. To let your deal teams handle many-to-many relationships between financial deals and interaction summaries, and financial deals and interactions, select **Use Many-to-Many Relationships**.
    
    You can select this setting, for example, to relate multiple financial deals to multiple (or single) interaction or interaction summary.
    
    1. If you want the components for financial deal management (Manage Participants and Interaction Summaries) to use the mappings from the financial deal junction objects, enable **Map Interaction and Interaction Summary to a Financial Deal using Junction Objects**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note Financial Deal Interaction Summary and Financial Deal Interaction are the junction objects in the Financial Deal data model. If you enable mappings from junction objects, the components ignore the direct lookup relationships from the interaction or interaction summary objects.
3. Add the Financial Deal Parties component to the financial deal page.
    1. On the financial deal record page, click the Setup icon, and select **Edit Page**.
    2. Drag the Financial Deal Parties component to the page.
    3. Save your changes.