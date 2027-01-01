---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 946cda97f65a356282fd1fde8080b8294f67d1dd4c34e0ba2f0baed0bd2213db
title: Configure Integration with Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_salesforce_marketing_cloud_journey_builder_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_marketing_cloud_journey_builder_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95bdd7ec03e9b2bf14612cc0cb175cd3e4e0ec35d39f7b9f63cc0d9030c8f3e2
description: Set up the integration between Journey Builder and Marketing Cloud Personalization.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Configure Integration with Journey Builder

Set up the integration between Journey Builder and Marketing Cloud Personalization.

### Required Editions

Before you can begin integration setup, refer to [Prerequisites for Journey Builder Integration](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_marketing_cloud_journey_builder_prereqs.htm&release=264.0.0&type=5 "Meet these prerequisites before configuring Journey Builder integration.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54849e48">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54849e48 ">To integrate with Journey Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54849e48 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

These steps describe how to add a Personalization Journey Builder Activity to an existing Journey Builder journey.

1. In Journey Builder, select the journey you want to use.
2. In the **Customer Updates** section, drag **Salesforce Personalization Activity** onto the canvas.
3. Click the **Salesforce Personalization Activity** on the canvas.
4. In the **Interaction Studio Activity Summary** pane, click **Configure**.
5. On the **Dataset** tab, select the dataset for the site, brand, or other item you want to send data to.
6. On the **Action Name** tab, select **Static** or **Dynamic** from the **Type** dropdown list.
    
     
    | Item | Description |
    | --- | --- |
    | **Static** | When selected, each person on the journey records the same action. For example, everyone on this journey is on the Welcome journey. |
    | **Dynamic** | When selected, each person on the journey records an action specified by an attribute in Marketing Cloud Engagement. For example, one person is on a Welcome Credit Card journey and another is on a Welcome Mortgage journey. |
7. For **Static** types, enter an **Action Name** to record in Personalization.
8. For **Dynamic** types, select a value from **Journey Data** or **Contact Data**.
    
    **Journey Data** is a snapshot of the data in the source data extension when the visitor enters the journey. This option appears only after you’ve configured an entry source. Data can change after a visitor enters the journey. To use the most current data, select from **Contact Data**.
9. On the **Identifiers** tab, select a **Salesforce Personalization Identifier**, and then map a **Marketing Cloud Attribute** to that identifier.
    
    For example, you can map the contact ID in Marketing Cloud Engagement to customerId in Personalization. The Personalization identity system combines records in Personalization that have the same value.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_important.png)
    
    Important To avoid having merged records that don’t represent the same individual, make sure that Salesforce Personalization Identifiers and any Marketing Cloud Engagement attributes that you select have unique values.
10. (Optional) Add additional identifiers, making sure to map the desired Marketing Cloud Engagement attribute.
11. (Optional) On the **Attributes** tab, click **Add Attribute** to add any Personalization attributes you want to use for targeting, segmentation, and personalization.
12. To view a summary of the activity configuration, click **Summary**.
13. Click **Done** to save the activity.