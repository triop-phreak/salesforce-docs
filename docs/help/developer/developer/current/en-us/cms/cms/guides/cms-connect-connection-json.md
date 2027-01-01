---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de45b77fd6d2f069eb338265c8b2be80564ecf900366ad5b4de727c698d979d6
title: Set Up a Connection for Your JSON CMS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-connect-connection-json.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-connection-json.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09d4e04f545f22efcecaec9034eba3f1c837d5282590eb94cabff266eab2e36f
products:
  - Salesforce CMS
---
# Set Up a Connection for Your JSON CMS

To set up a CMS connection to your JSON content, specify the server URL and paths to the content. The CMS connection lets your site page locate and retrieve CMS content.

1.  From Setup, in the Quick Find box, enter `Digital Experiences`, and then select **All Sites**.
2.  Click **Workspaces** next to your site.
3.  Click **Content Management** | **CMS Connect**.
4.  To create a connection, click **Add CMS Connection**, or if your site doesn’t have connections, click **New**.
5.  Enter the connection details.

    - **Name**—Enter a connection name. For example, `Blogs`.
    - **CMS Source**—Select your CMS source. For example, **WordPress**.
    - **Connection Type**—Select the connection type.
      - To use an authenticated connection, first [define a named credential](https://help.salesforce.com/articleView?id=named_credentials_about.htm) for your CMS site, and then enter the **Named Credential**.
      - To use a public connection, enter the CMS **Server URL** that’s accessible using HTTPS. Use a fully qualified domain name. For example, `https://public-api.wordpress.com`.
        ![Enter the server URL](https://developer.salesforce.com/docs/media/cms_json_endpt_serverurl.png)

    You can also select an existing connection to edit and add JSON content.

6.  In the JSON section, click **Add JSON**.

    **note:** When defining a JSON connection, skip the Root Path, CSS, and Scripts sections. They’re needed only for HTML connections.

7.  Enter a content type name. It can be anything you want. For example, `Home Improvement Blogs`. The name provides an easy way to group related content.
8.  Select the type of content to add. If it’s a single article or blog post, such as DIY Dryer Vent Cleaning, select **Content Item**. If it’s a grouping of items with links to individual blog posts, such as DIY Featured Blogs, select **Content List**. When you configure a content list, you also set up a content item that points to each item in the list.

    - For a content list:

      1.  Enter a name for the list. For example, `Featured Blogs`.
      2.  Enter the relative path to the JSON content in your CMS. For example, `rest/v1.1/sites/capricornblog.wordpress.com/posts`.

          ![Enter the JSON path](https://developer.salesforce.com/docs/media/cms_json_endpt_path.png)

      3.  For Node Path, enter a JSON expression for the starting node in the list. For example, `posts`. Because a JSON expression is expected here, don’t enter an @.

    - For a content item:

      **note:** To create a detail page and a Read More link for your list items, add a content item with your content list under the same content type name. When you publish your site changes and click the link for the detail page, it displays the corresponding item in full. For example, clicking the link under an item in a blog series displays the full blog article from your CMS, not just a summary.

      4.  Enter a name for the content item. For example, `Blog Item`.
      5.  Enter the relative path. For example, `rest/v1.1/sites/capricornblog.wordpress.com/posts/{component}`. The _{component}_ variable indicates the path for an item ID, like _$postId_. It's appended dynamically at run time based on the content item referenced. You can use these four variables in a JSON path: _{component}_, _{itemsPerPage}_, _{pageNumber}_, and _{offset}_.
      6.  Enter the ID and title paths for the content item. JSON expressions are expected in these paths, so don’t enter an @.

          ![Define a content list and a content item](https://developer.salesforce.com/docs/media/cms_json_connection.png)

9.  To add more JSON served content, repeat the previous steps for each content item or content list. You can add up to 5 different JSON connections, each with up to 1 JSON content item and 10 JSON content lists. Save the connection when you’re finished.
10. If your content has multiple languages, select **Enable language mapping**, and add at least 1 language. When you specify a path to a content item or list, you can use the _{language}_ variable to point to content in another language.

The next step is to drag a JSON component to your page using Experience Builder. For instructions, see [Add CMS Connect (JSON) Components to Your Site Pages](https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-json.md).

**See Also**

- [Reuse Content with CMS Connect JSON](https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-intro-json.md)
- [CMS Connect Examples](https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-examples.md)
