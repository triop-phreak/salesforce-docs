---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce116e9b09c5f9b718148282779d295a01e0897b49f321b0b7f8399ae43c7516
title: Create a Segment for Marketing Cloud Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_segment_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac4b0c05d0f03a8407e0cf192a91b23da8817ee72ca14c551379e2a8e31dcab7
description: A segment is a real-time grouping of users, or accounts, based on criteria you define using a set of segment categories and rules.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Create a Segment for Marketing Cloud Personalization

A segment is a real-time grouping of users, or accounts, based on criteria you define using a set of segment categories and rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12748e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12748e38 ">To create a segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12748e38 ">A role with Segments Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note If you want to maintain the structure of an existing segment and only make minor modifications, you can clone that existing segment instead of creating a segment.

1. In the **Audiences** section of the main navigation, select **User Segments** | **User Segments**.
    
    If you have accounts configured for your dataset, you also have the option to create account segments by selecting **Account Segments** | **Account Segments**.
2. Click **New Segment**.
3. Enter a **Segment Name** that describes its purpose.
4. Select a category from the **Select Category** dropdown to use for the first rule in your segment.
    
     
    | Category | Description |
    | --- | --- |
    | Campaign | You can create segments based on whether a user views or interacts with a campaign, and how often and how recently. You can also create segments for A/B testing. |
    | Action | You can create segments based on whether a user performs a specific action or a group of actions, and how often and how recently. Actions vary by dataset. You can view the actions for your dataset by selecting **Reports** | **Actions**. |
    | Subscription | You can create segments based on a subscription level or where a user or account is in the lifecycle of a subscription. The location of this segment rule option is dependent on your dataset configuration. The Personalization system typically tracks subscriptions for B2B sites at the account level, and at the user level for B2C sites. This category is available for demand-generation sites only. |
    | Visits | You can create segments based on a user’s visit data, including visit count, visit duration, visit recency, visit source, time since first visit, the originating referrer, and whether the user is anonymous. |
    | Location | You can create segments based on a user’s location, including ZIP code (US only), city, metro region, state or region, and country. Additionally, you can segment on the distance from a ZIP code (US only), city, or latitude-longitude coordinates. You can also use the user’s ISP to create segments. If you have B2B Detect, you can also create segments based on company name or industry. |
    | Metrics | You can create segments for certain metrics based on information that you provide during your implementation. You can also segment on text attributes (attribute equals, or attribute exists). |
    | Third Party | You can create a segment for users that have the defined third-party application ID. This option is available only if you have a first-class third-party email provider syncing with the Personalization system. |
    | Items | You can create segments based on items in your catalog, such as products, categories, articles, and keywords, and the amount spent, added to cart, or abandoned. |
5. Select the **Rule** for the category.
6. Configure the applicable parameters for the rule.
7. To add additional rules, click **New Rule**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note Each rule appears as a separate column in the Segment Details, and in the CSV file when you export the segment.
8. Select a logical operator for the additional rule:
    
     
    | Operator | Description |
    | --- | --- |
    | AND | Membership in the segment requires that a user meets all the criteria for all rules. |
    | OR | Membership in the segment requires that a user meets one or more of the criteria for the rules. |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note To include both AND and OR logical operators in your segment rules, create additional groups of rules.
9. To add another group of rules, click **New Group**.
10. Create additional rules as necessary.
11. To send a daily email report that includes the current membership link, and a list and count of the users added and removed, enter an email address in the **Email Reporting** field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note To qualify for daily email reports, a segment can only have up to 10,000 members.
12. Click **Save**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_tip.png)
    
    Tip Click **New Folder** to create folders that logically group segments so you can find them quickly in Filters and Goals and in Campaign Statistics. For example, segments with users who click through an email can all be in a folder named “Clickthrough." Drag a user segment to add it to a folder.