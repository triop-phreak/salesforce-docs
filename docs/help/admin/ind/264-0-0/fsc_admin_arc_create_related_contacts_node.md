---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0809af6554d7c1b4f4f9dc825c6f4a030548897c80e13d5af91f63b6d9f15b18
title: Configure a Related Contacts Node
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_arc_create_related_contacts_node.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_related_contacts_node.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1f105b004e76b73ab92af3228233b1d27899689d213252f35c5c94a99c6d19f
description: Lists contacts that fulfill a specified role for the selected person account. The relationship (association type) is contact-contact relationship.
products:
  - Financial Services
release: "264"
---
# Configure a Related Contacts Node

Lists contacts that fulfill a specified role for the selected person account. The relationship (association type) is contact-contact relationship.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35082e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35082e69 ">To create an ARC Relationship Graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35082e69 ">
              <p>Financial Services Cloud Extension OR FSC Sales</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note This card doesn’t display standard contacts that look up to accounts. To view contacts that look up to accounts in ARC, add the Contacts related list to the page layout that you use to display Account (Business) objects.

1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center**.
2. Click **New Relationship Graph** or edit an existing graph.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important The Root Node object must be Person Account to configure the Related Contacts Node.
3. Click the plus icon to add a child node.
4. On the Properties tab, configure the node properties as follows:
    
     
    | Field Name | Field Value |
    | --- | --- |
    | Object | Contact |
    | Relationship Type | Many-to-Many |
    | Junction Object | Contact-Contact Relationship |
    | Parent Node Lookup Field | Contact |
    | Object Lookup Field | Contact |
    
    ![ARC related contacts node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-product/images/feature_arc/arc_related_contacts_node.PNG)
5. Click **Done**. Configure the node Display and Actions tabs.
6. Save your graph.

After saving your graph, verify that the Related Contacts node appears correctly. To confirm, go to a person account and click the ARC tab. Click the Related Contacts node to check that the related contact details appear correctly.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note If related contacts don't appear, verify these requirements:

- Contact-to-contact relationships exist between the person accounts. To check, go to a person account and click the Related Contacts tab.
- The Root Node field is set to person account.
- You have Read permission on the related contact records and their fields.

#### See Also

- [Create a Relationship Graph in ARC](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_relationship_graph.htm&type=5&language=en_US)