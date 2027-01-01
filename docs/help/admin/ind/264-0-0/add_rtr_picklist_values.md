---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 264f770c4ff19df6ec995fdde02952fb9111f96ce23e7ae4cad2cd88d120d9ea
title: Add Picklist Values in the RTR Report Configuration object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/add_rtr_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.add_rtr_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 040c1f5daddbdd8334d96b2fe89229a8a48f60ac9dab20adef4053b6a3453a62
description: In the RTR Report Configuration object's Usage picklist, add a picklist value to specify that Agents can read measure values in the real-time report.
products:
  - Consumer Goods
release: "264"
---
# Add Picklist Values in the RTR Report Configuration object

In the RTR Report Configuration object's Usage picklist, add a picklist value to specify that Agents can read measure values in the real-time report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on licenses</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118211e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118211e74 ">To add configuration picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118211e74 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager, enter RTR Report Configuration, and then select **RTR Report Configuration**.
2. Click **Fields & Relationships**.
3. Click **Usage**.
4. In the Values section, click **New**, and then add these picklist values.
    - Name: copilotaccountreportmeta
        
        Label: Agentforce Account Measures Metadata
    - Name: copilotpromotionreportmeta
        
        Label: Agentforce Promotion Measures Metadata
5. Save your changes.