---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a81ff49e00f1e451e250e6e421ed77f5c858c89b9222af18f94be6a1175ee56
title: Environment Hub FAQ
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/environment-hub-faq-map.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/environment-hub-faq-map.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2dd37cf8838dc951746fd1e1df3ee8e02d6d310b06b59aadd7364c98fed6fa74
products:
  - AppExchange
---

# Environment Hub FAQ

Answers to common questions about the Environment Hub.

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic ([not available in all orgs](https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&type=5)) and Lightning Experience|
|Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions|

**note:** Building a new app? Have you considered using second-generation managed packages? Flexible versioning and the ability to share a namespace across packages are just two reasons why developers love creating second-generation managed packages. We think you’d love it, too. To learn more, see: [Why Switch to Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/why_switch_2GP.htm), and [Comparison of First- and Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_comparison.htm).

## Can I use the Environment Hub in Lightning Experience?

Yes, both Salesforce Classic and Lightning Experience support the Environment Hub.

## Where do I install the Environment Hub?

If you’re an ISV partner, the Environment Hub is already installed in your Partner Business Org.

Otherwise, install the Environment Hub in an org that all your users can access, such as your CRM org. Do not install the Environment Hub in a Developer Edition org that contains your managed package. Doing so can cause problems when you upload a new package version or push an upgrade to customers.

## Can I install the Environment Hub in more than one org?

Yes, but you must manage each Environment Hub independently. Although Salesforce recommends one Environment Hub per company, several hubs could make sense for your company. For example, if you want to keep orgs that are associated with product lines separate.

## Can I enable the Environment Hub in a sandbox org?

No, you can’t enable the Environment Hub in a sandbox org. Enable the Environment Hub in a production org that all your users can access.

## What kinds of orgs can I create in the Environment Hub?

You can create orgs for development, testing, and trials. ISV partners can also create partner edition orgs with increased limits, more storage, and other customizations to support app development. If you’re a partner but don’t see partner edition orgs in the Environment Hub, log a support case in the Salesforce Partner Community.

|Org Type|Best Used For|Expires After|
|--------|-------------|-------------|
|Group Edition|Testing|30 days|
|Enterprise Edition|Testing|1 year|
|Professional Edition|Testing|30 days|
|Partner Developer Edition|Developing apps and Lightning components|Never|
|Partner Group Edition|Robust testing and customer demos|1 year, unless you request an extension|
|Partner Enterprise Edition|Robust testing and customer demos|1 year, unless you request an extension|
|Partner Professional Edition|Robust testing and customer demos|1 year, unless you request an extension|
|Trialforce Source Org|Creating Trialforce templates|1 year, unless you request an extension|
|Consulting Partner Edition|Customer demos|1 year, unless you request an extension|

For information on the differences across Salesforce org editions, see Salesforce Help: [Salesforce Features and Edition Allocations](https://help.salesforce.com/s/articleView?id=xcloud.overview_limits_general.htm&type=5). For information on partner edition orgs, search for Knowledge Article: Benefits of Using a Partner Development Org and Demo Environment.

## How is locale determined for the orgs I create in the Environment Hub?

Your Salesforce user locale determines the default locale of orgs that you create.

For example, if your user locale is set to `English (United Kingdom)`, that is the default locale for the orgs you create. In this way, the orgs you create are already customized for the regions where they reside.

## Are the orgs that I create in the Environment Hub the same as the ones I created in the Partner Business Org?

Yes, the orgs are identical to the ones that you created in the Partner Business Org.

The Environment Hub uses the same templates, so the orgs come with the same customizations, such as higher limits and more licenses. You can also use the Environment Hub to create the same Group, Professional, and Enterprise Edition orgs that customers use. That way, you can test your app against realistic customer implementations.

## Can an org be a member of multiple Environment Hubs?

No, an org can be a member of only one Environment Hub at a time. To remove an org from an Environment Hub so you can associate it with a different one:

1.  Go to the Environment Hub tab.
2.  Find the org, from the drop-down select **Remove**.
3.  Once removed, connect the org to the desired Environment Hub:
    1.  In the Environment Hub tab, click **Connect Org**.
    2.  Enter the admin username for the org.
    3.  Click **Connect Org**.
    4.  Enter the org’s password, then click **Allow** to allow the Environment Hub to access org information.

## Can I disable the Environment Hub?

After you install the Environment Hub in an org, you can’t disable it. However, you can hide the Environment Hub from users. Go to Setup and enter `App Menu` in to the Quick Find box, and then select **App Menu**. From the App Menu, you can choose whether to hide an app or make it visible.
