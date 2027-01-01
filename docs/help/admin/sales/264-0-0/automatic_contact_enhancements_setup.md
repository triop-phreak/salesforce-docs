---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33bffb26e385d7fad6c0aad45d3f070a6f28776a36961c272fb5c0013f9448b5
title: Set Up Automatic Contact Enhancements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/automatic_contact_enhancements_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.automatic_contact_enhancements_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c903ea36214bd640aebbc55f130e46a2219b233183ce044e9625423bfd59172
description: Turn on Automatic Contact Enhancements, add fields to the contact record layout and list views, and recognize when the feature is on.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Automatic Contact Enhancements

Turn on Automatic Contact Enhancements, add fields to the contact record layout and list views, and recognize when the feature is on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Einstein 1 Sales</strong>, and <strong>Agentforce 1 Sales Edition</strong>. The feature is also available with the <strong>Einstein for Sales</strong>, <strong>Sales Engagement</strong>, and <strong>Revenue Intelligence</strong> add-ons.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65935e88">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65935e88 ">To enable or disable Automatic Contact Enhancements: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65935e88 ">View Setup and Configurations AND Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65935e88 ">To view the Automatic Contact Enhancements setup page: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65935e88 ">View Setup and Configurations </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_tip.png)

Tip Check out this feature in Salesforce Go! Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

Before you start, check that you’ve met the requirements in [Considerations for Automatic Contact Enhancements](https://help.salesforce.com/s/articleView?id=sales.automatic_contact_enhancements_considerations.htm&release=264.0.0&type=5 "Learn about requirements, impacted fields, and supported languages for Automatic Contact Enhancements.").

1. [Enable Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US) in Setup.
2. If you haven’t already, enable [Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_aac.htm&language=en_US).
3. From Setup, enter Contact Creation Automation in the Quick Find box, and select it.
4. Turn on Automatic Contact Enhancements.
    
    ![The toggle to turn on Automatic Contact Enhancements](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/sales_relationship_selling/eac_contact_enhancement_settings.png)
5. To see the Buyer Attributes, Department Group, and Seniority Level fields on the contact record, add the fields to the Contact record layout. You can also add them to list views. Buyer Attributes, Department Group, and Seniority Level fields are available with all profiles except custom and minimum-access. To provide access, use field-level security in Object Manager.
    
    ![List view of contacts for Ursa Major Solar account, with Seniority Level, Department Group, and Buyer Attributes columns highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/sales_relationship_selling/list_automatic_contact_enhancement_fields.png)

Automatic Contact Enhancements starts updating your contact records from your new email interactions and up to 4 historical email interactions. For a list of fields that are updated, see [Considerations for Automatic Contact Enhancements](https://help.salesforce.com/s/articleView?id=sales.automatic_contact_enhancements_considerations.htm&release=264.0.0&type=5 "Learn about requirements, impacted fields, and supported languages for Automatic Contact Enhancements.").

An indicator on contact records shows that the feature is on.

![Contact record details with Data Enhanced by Einstein text highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/sales_relationship_selling/contacts_record_ce.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If your org uses custom Contact record pages, the indicator may not appear automatically. To display it, add the **Sales Einstein GPT for Contacts** component to the page using Lightning App Builder.

#### See Also

- [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)
- [Turn On Buyer Relationship Map](https://help.salesforce.com/s/articleView?id=sales.buyer_relationship_map_setup.htm&release=264.0.0&type=5 "Learn how to turn on Buyer Relationship Map.")
- [Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_aac.htm&type=5&language=en_US)