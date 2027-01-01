---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fb5e29f98d5d09dfd26fa42660576762d56b7f4858ec0eaedd17d0e6de7db33
title: Data Category Visibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/category_visibility_whatis.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.category_visibility_whatis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a9c04b5e507495ddb4d5d0497c8c17ed80bc155d818eb954a8c1896577bf74e
description: Data category visibility can be set with roles, permission sets, permission set groups, or profiles. Data category visibility determines the individual data categories, categorized articles, and categorized questions that you can see.
products:
  - Service Cloud
release: "264"
---
# Data Category Visibility

Data category visibility can be set with roles, permission sets, permission set groups, or profiles. Data category visibility determines the individual data categories, categorized articles, and categorized questions that you can see.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Since the Summer '20 release, standard Salesforce sharing for Lightning Knowledge is available. Switching to standard sharing changes how you work with data categories and how users can access Knowledge articles. The View All Records permission works only when standard sharing is enabled for Knowledge. See [Sharing Considerations for Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_sharing_considerations.htm&type=5&language=en_US).

Three types of visibility are available. With custom data category visibility, you can see only the data categories permitted by their role, permission sets, or profile.

- All Categories: All categories are visible.
- None: No categories are visible.
- Custom: Selected categories are visible.

Visibility Setting Enforcement

To ensure a wide range of relevant information, category group visibility is broadly interpreted. Setting a category as visible makes that category and its entire directly related family line—ancestors, immediate parent, primary children, other descendants—visible to users. For example, consider a Geography category group with continents such as Asia and Europe at the top level, various countries at the second level, and cities at the third level. If France is the only visible category selected, then you can see articles classified with Europe, France, and all French cities. In other words, you can see categories that have a direct vertical relationship to France but you can’t see articles classified at or below Asia and the other continents.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Only the first-level categories in the category group are visible on the Answers tab. In the Geography example, only the continent categories appear on the Answers tab; therefore, if France is the category selected as visible in category group visibility settings, zone members can see questions classified with Europe.

Category group visibility settings are enforced on the Answers tab, Article Management tab, Articles tab in all channels (internal app, partner portal, Salesforce.com Community, and Customer Portal), and the public knowledge base. In the following areas, users only see the categories that their visibility settings allow:

- On the Article Management tab, when creating or editing articles
- On the Article Management tab and the Articles tab, the category dropdown menu for finding articles
- On the Answers tab, the categories listed below the zone name

Initial Visibility Settings

If role, permission set, or profile data category visibility hasn’t been set up, all users can see all data categories. However, if data category visibility is set, users with no data category visibility by role, permission set, or profile, only see uncategorized articles and questions unless you make the associated categories visible by default. Role, permission set, and profile visibility settings restrict default visibility settings. For example, if a data category is visible by default, it isn’t seen by a user whose role restricts access to that data category.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note

If data category visibility is defined with roles, permission sets, and profiles, Salesforce uses a logical OR between the definitions to create a visibility rule for each user.

Role-Based Visibility Setting Inheritance

Child roles inherit their parent role's settings and are kept in sync with changes to the parent role. You can customize and reduce the child role's visibility, but you can’t increase it to be greater than that of the parent role. By default, Customer Portal users and partner portal users inherit the category group visibility settings assigned to their account managers. You can change the category group visibility settings for each portal role. Because high-volume portal users don't have roles, you must designate visibility settings by permission set or profile before these users can view categorized articles and questions.

Categorized Article Visibility

User’s can see an article if they can see at least one category per category group on the article. For example, consider an article that is classified with California and Ohio in the Geography category group and Desktop in the Products category group:

- If you have visibility on Ohio and Desktop (but not California), you can see the article.
- If you don't have visibility on either California or Ohio but do have visibility on Desktop, you don’t see the article.
- If you have visibility on California but not Desktop, you do not see the article.

Revoked Visibility

Data category visibility can be revoked (set to **None**) for a particular category group. Users in the target role, permission set, or profile can only see articles and questions that aren't classified with a category in that category group. For example, if a user’s visibility for the Geography category group is revoked and has visibility only to the Products category group, the user sees only articles classified under the Products category. You can assign an answer zone to only one category group. So if you assign the Geography category group to the answer zone, and revoke a member's visibility for the group, the member can only see uncategorized questions.

For a detailed example, see [Category Group Article Visibility Settings Examples](https://help.salesforce.com/s/articleView?id=service.category_visibility_whatis_example.htm&release=264.0.0&type=5 "Review examples of category group settings for article visibility permissions.").

- **[How Category Visibility Differs from Other Salesforce Models](https://help.salesforce.com/s/articleView?id=service.category_visibility_comparesharing.htm&release=264.0.0&type=5)**  
    These settings are unique to articles and questions and differ from other Salesforce models
- **[Category Group Visibility on Roles](https://help.salesforce.com/s/articleView?id=service.category_visibility_view.htm&release=264.0.0&type=5)**  
    The Category Group Visibility Settings related list summarizes which categories users in the role can see, according to category group.
- **[Modify Default Data Category Visibility](https://help.salesforce.com/s/articleView?id=service.category_visibility_default.htm&release=264.0.0&type=5)**  
    You can edit the default data category visibility.
- **[Edit Category Group Visibility](https://help.salesforce.com/s/articleView?id=service.category_visibility_modify.htm&release=264.0.0&type=5)**  
    You can edit your data category visibility.
- **[Category Group Article Visibility Settings Examples](https://help.salesforce.com/s/articleView?id=service.category_visibility_whatis_example.htm&release=264.0.0&type=5)**  
    Review examples of category group settings for article visibility permissions.

#### See Also

- [Sharing Considerations for Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_sharing_considerations.htm&release=264.0.0&type=5 "Sharing gives you control and flexibility to set access to articles with organization-wide defaults, owner-based sharing, and criteria-based rules. Sharing is just one piece of the puzzle. It works with object permissions, app permission such as viewing draft articles, administrator access, and whether the article is available internally, externally, or publicly. Keep these considerations in mind when you plan your sharing model.")