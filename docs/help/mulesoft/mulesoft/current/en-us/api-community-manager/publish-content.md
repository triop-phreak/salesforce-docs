---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 589f06cdd9ce2c3e9038abdb348d2893ec2767c9b76f5033395cb49e9f85af6e
title: Publish Content and CMS Articles
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-community-manager/publish-content.md
canonical_url: https://docs.mulesoft.com/api-community-manager/publish-content
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d30d38c9ca3c1a89e3e7acec02818b2c84c89bebe1016fcedc349cc6d167cb2b
description: MuleSoft Documentation Site
products:
  - API Community Manager
latest: true
---
---
product: API Community Manager
---

# Publish Content and CMS Articles

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

With Anypoint API Community Manager, you can create, organize, and publish content for your
community, including news, tutorials, developer blog posts, and events.

This content is stored in
[Salesforce content management system (CMS)](https://help.salesforce.com/s/articleView?language=en_US&id=community_managed_content_overview.htm&type=5)
articles. These articles are separate from the API documentation stored in Exchange. The API release
process includes API documentation updates, and the CMS article release process is usually separate.
Often a development team will lead the API release process and a marketing team will lead the CMS
article release process.

## Create a New Article in Salesforce CMS

> [!NOTE] You can also author API Community Manager content in
> [an external CMS system through CMS Connect](https://help.salesforce.com/s/articleView?language=en_US&id=communities_cms_connect.htm&type=5).

1.  Open the API Community Manager control panel.

    If you don’t see **API Community Manager** in **App Launcher**, follow
    [Enable API Community Manager Control Panel](https://docs.mulesoft.com/api-community-manager/manual-setup#enable-api-community-manager-control-panel).

2.  Select **Manage CMS Content**. The Salesforce Experience Cloud **Content Management** interface
    is displayed. The **Content Management** interface is organized into these panels:

    - **Content**: Lists each article in your community.

    - **Collections**: Lists collections in your community, such as **News** for news articles and
      **Blogs** for blog posts. Each collection is a list of articles.

    - **Topics**: Lists article Topic groupings. Topics are similar to tags.

    - **Recommendations**: Drives community engagement by recommending videos, trainings, events,
      and more for your users.

3.  Select **Salesforce CMS**. The **Salesforce CMS** interface displays the workspaces in your
    Salesforce organization. TIP: The **Salesforce CMS** interface enables other teams, such as
    marketing or business development, to own the creation and publication of content articles in a
    single place, and reuse content across multiple communities.

4.  Select the workspace in which you want to create the new article. A tab for that workspace is
    displayed that contains a list of the workspace’s content articles.

5.  Select **Add Content**.

6.  Fill in the article’s **Title**, **Body**, **Featured Image**, and **Excerpt**. The **Excerpt**
    is the preview text on an article’s carousel tile.

7.  When finished with your changes, select **Save Draft**. You can edit and save the draft again
    any number of times.

8.  When you are ready to publish the article, select **Publish**.

## Add the Article to a Collection

1.  Open the API Community Manager control panel.

2.  Select **Manage CMS Content**. The Salesforce Experience Cloud **Content Management** interface
    is displayed. It shows a list of your community’s articles.

3.  Select **Collections**.

4.  Select the appropriate collection for your article.

5.  Select **Edit**. Articles selected to be part of the collection have green check marks to the
    left of their names.

6.  Select the plus sign (`+`) next to your new article to add it to the collection.

7.  Select **Save**.

The collection now lists your new article.

The
[Salesforce Experience Cloud documentation](https://help.salesforce.com/s/articleView?language=en_US&id=community_managed_content_collections.htm&type=5)
describes additional ways to add articles to collections, and includes more advanced categorization
capabilities using topics and rules.

## Display the Collection in Your Community

1.  Open the API Community Manager control panel.

2.  Click **Shortcuts to applications** and select **Site Builder**. A preview of your community’s
    site is displayed.

3.  If the collection containing your new article is already displayed in a **CMS Collection**
    component, then your new article will be visible there.

4.  Your article will be visible in any new **CMS Collection** components displaying the collection
    containing the article.

## Create Collections to Organize Content

1.  Open the API Community Manager control panel.

2.  Select **Manage CMS Content**.

3.  Select **Collections**.

4.  Select **New**.

5.  Enter a name for your collection, select the source **CMS Content**, and choose to curate the
    collection **Manually**.

6.  From the list of community articles, select the ones you want to include in the collection by
    selecting the plus sign (`+`) next to each article.

7.  Select **Finish**.

8.  To use your new collection on your community site, open the API Community Manager control panel,
    click **Shortcuts to applications**, and select **Site Builder**.

9.  Add a **CMS Collection** component to a page in your community.

10. Select the component to open its configuration menu, and select **Change Collection** to select
    your new collection.

The new collection of articles is now displayed on your community page.

## External CMS Systems

You can also author API Community Manager content in
[an external CMS system through CMS Connect](https://help.salesforce.com/s/articleView?language=en_US&id=communities_cms_connect.htm&type=5).

External CMS systems can include Adobe Experience Manager, Drupal, Wordpress, and others.

You can learn more about CMS Connect on Trailhead with the trail
[Deploy Fast and Personalize the Experience](https://trailhead.salesforce.com/content/learn/modules/partner-relationship-management/deploy-fast-and-personalize-the-experience).

## See Also

- [Manage Your Community’s Pages and Their Properties in Community Builder](https://help.salesforce.com/s/articleView?language=en_US&id=community_builder_manage_pages_overview.htm&type=5)

- [Salesforce Content Management System (CMS) (Beta)](https://help.salesforce.com/s/articleView?language=en_US&id=community_managed_content_overview.htm&type=5)
