---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34c4bf41489e885c8e5f6268d787f95130adc4dc46df4ddafe231d709c60a8f0
title: Personalize Your External CMS Content
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-connect-personalization.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-personalization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bcbf90c4548cc44091af29da0d749104612a3b737735cf8cc382b3619dc64c8
products:
  - Salesforce CMS
---
# Personalize Your External CMS Content

CMS Connect supports content from Adobe Experience Manager (AEM) that’s personalized using Client Context. If you have this content, you can enable personalization in your site so that you decide who sees what. You can keep the branding and other personalized content consistent between your site and your website. Render content according to different user segments based on criteria such as geolocation or language.

Some upfront effort is required to get personalization working in your site. You must create and install a connector JSP page and expose it through an HTML page in AEM. The connector page contains the JSP with your website’s personalization mapping logic. We provide the code for it in [CMS Connector Page Code](https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-personalization-connector.md). Sometimes you must add code, depending on how you want to run scripts. Then you provide the path to this connector page in AEM when you’re setting up the CMS connection in your site. In your CMS connection, you can also add a path to your JavaScript file if you want to run scripts dynamically inside the JSP file.

## Set Up Personalization and the Connector Page in AEM

1.  If you haven’t done so already, set up personalization using Client Context in AEM.
    - Create personalization rules based on your segments and what you want them each to see. Create an experience for each segment.
    - Determine which personalized content that you want to host in your site. Each component in AEM has a default URL. Make a list of these URLs along with the components that they’re for. You need these URLs when you set up your CMS connection.
2.  Use the [CMS connector page code](https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-personalization-connector.md) to create a connector JSP page and expose it through an HTML page in AEM.

## Enable Personalization in Your CMS Connection

1.  [Create a CMS connection](https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-create-connection.md) (or [edit an existing one](https://developer.salesforce.com/docs/platform/cms/guide/cms-connect-edit-connection.md)) where you want to host your personalized content.

    ![Personalize your CMS connection](https://developer.salesforce.com/docs/media/cms_connection_pers.png)

2.  Select **Use Personalization**.
3.  In **Connector Page Path**, enter the path to the connector JSP page you installed in AEM.
4.  If you want your personalized content to run scripts dynamically, enter the path to your JavaScript file in **Script Path**.
5.  Click **Save**.

## Enable Personalization in Your Page Components

1.  Navigate to Experience Builder.
2.  To personalize a header or footer, click ![Builder settings icon](https://developer.salesforce.com/docs/media/cms_builder_gear.png), and select **Settings** | **CMS Connect**. If you don’t want to use a personalized header or footer, skip this step and the next step.

    ![CMS Connect settings in Builder](https://developer.salesforce.com/docs/media/cms_builder_settings.png)

3.  In **Header Source** and **Footer Source**, choose the name of the connection that contains the personalized content. In **Header Path** and **Footer Path**, enter the Default Experience URL from AEM for the header and footer components. Append `.html` to default URLs copied from AEM. Select **Use Personalization** for the header and footer.
4.  To personalize content on a site page, drag a CMS Connect (HTML) component to your page (or edit an existing one). In the component’s property editor, choose the connection name in **CMS Source**. In **Component Path**, paste the Default Experience URL for the component from AEM. Append `.html` to the component path since it’s not included in the path in AEM.

    ![Personalization in Builder](https://developer.salesforce.com/docs/media/cms_builder_property_editor.png)

5.  Repeat these steps for any additional components that you want to personalize.
