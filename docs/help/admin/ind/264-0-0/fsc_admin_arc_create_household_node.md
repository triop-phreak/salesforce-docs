---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e45fc2b01913e92ad86d8b9dcfb7cf63fb1dde9fd8cefde41af9df782a24a10
title: Configure a Household Node
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_arc_create_household_node.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_household_node.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cdf6c3d055d55c11d5bc4a822c78af97d783dc5f7a766f7fc9ad1f27619d1ee
description: Lists household accounts that are related to the selected person account, such as households or trusts that the person belongs to.
products:
  - Financial Services
release: "264"
---
# Configure a Household Node

Lists household accounts that are related to the selected person account, such as households or trusts that the person belongs to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117706e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117706e69 ">To create an ARC Relationship Graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117706e69 ">
              <p>Financial Services Cloud Extension OR FSC Sales</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center**.
2. Click **New Relationship Graph** or edit an existing graph.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important The Root Node object must be Person Account to configure the Household Node.
3. Click the plus icon to add a child node.
4. On the Properties tab, configure the node properties as follows:
    
     
    | Field Name | Field Value |
    | --- | --- |
    | Object | Account |
    | Relationship Type | Many-to-Many |
    | Junction Object | Account-Contact Relationship |
    | Parent Node Lookup Field | Contact |
    | Object Lookup Field | Account |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If Contact doesn't appear as a field option:
    
    - Make sure that the Junction Object is set to Account-Contact Relationship.
    - Make sure that contact-contact relationships are created in your org. To check, go to a person account's Related Contacts tab.
    - Make sure that the Root Node object is set to Person Account.
    - If the issue continues, contact Salesforce Support with your org configuration details.
5. Click **Filter** and define the following filter criteria:
    
     
    | Field Name | Field Value |
    | --- | --- |
    | Apply filter to | Object |
    | Field | Record Type |
    | Operator | equals |
    | Value | Household |
6. Click **Done**. Configure the node Display and Actions tabs.
7. Save your graph.

After saving your graph, verify that the Household node displays correctly. To confirm, go to a person account that belongs to a household and open the ARC tab. Make sure that the household node appears in the graph. Click the household node to check that household member details display correctly.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note If household members don't appear, make sure that:

- The person account has an active Account-Contact Relationship with a household account.
- The household account Record Type is set to Household.
- You have read access to the household account and its related fields.
- Contact-contact relationships exist between the related person accounts. If you use Salesforce without the Financial Services Cloud managed package, Salesforce doesn't create these relationships automatically. Add them manually on each person account's **Related Contacts** tab.

#### See Also

- [Create a Relationship Graph in ARC](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_relationship_graph.htm&type=5&language=en_US)