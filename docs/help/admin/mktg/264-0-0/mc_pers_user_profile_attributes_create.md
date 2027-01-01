---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6e4de1f09d0fccf932e300deb9708eb696ae339fa726b2db1bc825b3b965cd5
title: Create a User Profile Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_user_profile_attributes_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_user_profile_attributes_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51397deffc3ed3972d723115a9a93542bbaf4b362937fe398ae935c96d2c027a
description: User profile attributes can collect data you can use in segmentation, reporting, or with integrated third-party systems. For example, if you create a form in Personalization, you can assign each field to an existing attribute. Depending on the configuration of your dataset, the attributes can either collect the data for reporting, or can write it to a third-party integrated system.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Create a User Profile Attribute

User profile attributes can collect data you can use in segmentation, reporting, or with integrated third-party systems. For example, if you create a form in Personalization, you can assign each field to an existing attribute. Depending on the configuration of your dataset, the attributes can either collect the data for reporting, or can write it to a third-party integrated system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95921e42">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95921e42 ">To create user profile attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95921e42 ">A role with User/Account Profile &gt; Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

Before you begin creating user profile attributes, we suggest learning more about [Attribute Update Logic](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_profile_attribute_update.htm&release=264.0.0&type=5 "You can use multiple sources to update attributes. Attributes retain values from authenticated sources such as ETL or Channel: Server (/authevent API) over lower priority sources, such as the web.").

1. From the main navigation, select **Settings** | **Attributes**.
2. On the **User Attributes** tab, click **New Attribute**.
3. Enter a **Name** for the attribute.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note You can’t change the name after you save the attribute. User profile attributes and account profile attributes can’t have the same name.
4. Enter a **Label** that describes the attribute. The label appears in the Unified Customer Profile.
5. Select the **Type** for the attribute.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note Identity attributes must be strings.
6. Select an option from the **Classification Override** dropdown:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:83.33333333333334%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95921e160">Item</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95921e163">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d95921e160 ">Sensitive</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95921e163 ">The attribute displays only to admins or people with a role that
                  includes User/Account Profile &gt; View Sensitive permissions, and you
                  can’t use the attribute in a campaign. People with lesser permissions
                  see asterisks instead of sensitive values on the Unified Customer
                  Profile and segment lists. Additionally, email address fields (with a
                  name of "emailAddress") aren’t searchable.</td>

              </tr>
              <tr class="">
                <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d95921e160 ">Personally Identifiable</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95921e163 ">
                  <p>Anyone can view the attribute, but you can’t use the attribute in
                    a campaign.</p>
                  <p style="margin-bottom:0;">The built-in identity types contain personally
                    identifiable data, so their attributes should use this
                    classification.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d95921e160 ">Nonsensitive</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95921e163 ">Anyone can view the attribute, and you can use the attribute in a
                  campaign.</td>

              </tr>
            </tbody>
          </table>
7. If applicable, select the **Identity Type** for the attribute.
8. To save the attribute, click the checkmark icon.
9. Create additional attributes as necessary.
    
    For the maximum number of user profile attributes per dataset, see [Limits for Marketing Cloud Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_limits.htm&release=264.0.0&type=5 "Learn about the limits and capabilities in Marketing Cloud Personalization.").

#### See Also

- [Attribute Update Logic](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_profile_attribute_update.htm&release=264.0.0&type=5 "You can use multiple sources to update attributes. Attributes retain values from authenticated sources such as ETL or Channel: Server (/authevent API) over lower priority sources, such as the web.")