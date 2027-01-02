---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a960d1aaca2ca876580c5a339657eafad33fc194d77627f458d5c85fce8e98d
title: Create an LWR Site in Experience Cloud
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/get-started/get-started-create.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/get-started-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee04678ffc512b43c26dc40043e14ac21f1294263cf0055212ebb0d3c7fc4597
products:
  - Experiences
---

# Create an LWR Site in Experience Cloud

Select the Build Your Own (LWR) or the Microsite (LWR) template to create an LWR site in Experience Cloud.

From Winter ’23, the way you create an LWR site has changed in two key ways.

-   Before Winter ’23, when you created an LWR site, you could create an authenticated or an unauthenticated site, which affected the site’s URL. LWR sites created in Winter ’23 or later are authenticated sites by default and no longer include `/s` at the end of their URLs. See [Custom URL Paths in LWR Sites](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/template/template-differences-url.md).
-   From Winter ’23, new LWR sites and CMS workspaces that you create are hosted together on the enhanced sites and content platform, which offers partial deployment, site content search, and easy content management. As a result, any new LWR sites that you create using the Microsite (LWR) or the Build Your Own (LWR) templates are now enhanced LWR sites. See [What Is the Enhanced Sites and Content Platform](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_enhanced.htm&type=5) in Salesforce Help.

To create an LWR site:

1.  From Setup, in the Quick Find box, enter `Digital Experiences`, then select **All Sites**, and click **New**.
2.  In the site creation wizard, select **Build Your Own (LWR)** or **Microsite (LWR)**, and click **Get Started**.

    ![Site creation wizard](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_create.png)

3.  Enter a name and base URL value.

    The base URL value is appended to the domain that you created when you enabled Digital Experiences. For example, if your domain name is `UniversalTelco.my.site.com` and you’re creating a partner site, you can enter `partners` to create a unique URL `UniversalTelco.my.site.com/partners`.

4.  Click **Create**.

    After you create your site, the Experience Workspaces area appears.


You can also create the site programmatically [through Connect API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_communities.htm) or [using Salesforce CLI commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_force_community.htm).

**See Also**  


-   [Custom URL Paths in LWR Sites](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/template/template-differences-url.md)

