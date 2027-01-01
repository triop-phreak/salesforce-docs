---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5c78b8db3d9e42f3851a0df06ad768dd1847156aff4e2c73ff94cac38d8f830
title: Create an Account Profile Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_account_profile_attributes_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_account_profile_attributes_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4302af5969dd00d7ae1792274e08b28b2cdf7785c779f6cf202202b05f2cf7ff
description: Account profile attributes can collect data you can use in segmentation, reporting, or with integrated third-party systems. For example, if you create a form in Personalization, you can assign each field to an existing attribute. Depending on the configuration of your dataset, the attributes can either collect the data for reporting, or can write it to a third-party integrated system.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Create an Account Profile Attribute

Account profile attributes can collect data you can use in segmentation, reporting, or with integrated third-party systems. For example, if you create a form in Personalization, you can assign each field to an existing attribute. Depending on the configuration of your dataset, the attributes can either collect the data for reporting, or can write it to a third-party integrated system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45793e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45793e38 ">To create account profile attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45793e38 ">A role with User/Account Profile &gt; Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_important.png)

Important Account Profiles was retired in August 2024. For more information, see [Personalization Account Profiles Retirement](https://help.salesforce.com/s/articleView?id=001744617&type=1&language=en_US).

1. Before you begin, learn about [Attribute Update Logic](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_profile_attribute_update.htm&release=264.0.0&type=5 "You can use multiple sources to update attributes. Attributes retain values from authenticated sources such as ETL or Channel: Server (/authevent API) over lower priority sources, such as the web.").
2. From the bottom section of the main navigation, select **Settings > Attributes**.
3. Click the **Account Attributes** tab.
4. Click **New Attribute**.
5. Enter a **Name** for the attribute.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note You can’t change the name after you save the attribute. Account profile attributes and user profile attributes can’t have the same name.
6. Enter a **Label** that describes the attribute.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note The label appears in the Unified Account Profile.
7. Select the **Type** for the attribute.
8. Select an option from the **Classification Override** dropdown:
    
     
    | Attribute | Description |
    | --- | --- |
    | **Sensitive** | The attribute displays only to admins or people with a role that includes User/Account Profile > View Sensitive permissions, and you can’t use the attribute in a campaign. People with lesser permissions see asterisks instead of sensitive values on the Unified Account Profile and segment lists. Additionally, email address fields (with the name of "emailAddress") aren’t searchable. |
    | **Personally Identifiable** | Anyone can view the attribute, but you can’t use the attribute in a campaign. |
    | **Nonsensitive** | Anyone can view the attribute, and you can use the attribute in a campaign. |
9. To save the attribute, click the checkmark icon.
10. Create additional attributes as necessary.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note The maximum number of account profile attributes per dataset is 100.

#### See Also

- [Attribute Update Logic](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_profile_attribute_update.htm&release=264.0.0&type=5 "You can use multiple sources to update attributes. Attributes retain values from authenticated sources such as ETL or Channel: Server (/authevent API) over lower priority sources, such as the web.")
- [Personalization Account Profiles Retirement](https://help.salesforce.com/s/articleView?id=001744617&type=1&language=en_US)