---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa3971c611b9bd89938268c6b7fb521c50a9308403d11888517ca5b18ae5099c
title: Customize Your Lightning Pages with the Actions & Recommendations Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce_guided_engagement/guides/guided-engagement-setup-component.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-setup-component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a7a172fce28a4a8b9769a897bca0663b3366a3bc6bee2c44badbf6390dbb8c0
products:
  - Service Cloud
---

# Customize Your Lightning Pages with the Actions & Recommendations Component

The Actions & Recommendations component displays RecordActions associated to the parent record. Add the component to your Lightning pages so that users can see the actions that they can take.

## Before You Begin

**note:** You can add the Actions & Recommendations component to Lightning console and standard navigation pages for most objects. To learn about supported objects, see [Supported Apps, Channels, and Objects](https://developer.salesforce.com/docs/service/salesforce-guided-engagement/guide/guided-engagement-support.md).

First, plan out your user’s experience. When do you want users to see the component? What records will your users be on? What other information do you want your users to see on the page?

After you identify a record page to edit, create a custom Lightning page for it using one of the pinned region templates available in the Lightning App Builder. The pinned region page allows you to display the Actions & Recommendations component while flows open in subtabs for console apps.

## Steps

1.  Before you add the component to your record pages, [create an Actions & Recommendations deployment](https://help.salesforce.com/articleView?id=console_lex_guided_action_deployment.htm).

2.  Add the component to your pages.

    In the Lightning App Builder, drag the Actions & Recommendations component to a pinned region on a page. For the Service Console app, we recommend adding the component to the left pinned sidebar.

3.  Select the deployment in component properties.

    ![Add the component to your page and select the deployment in component properties.](https://developer.salesforce.com/docs/media/guided_action_deployment_lab.png)

    If you don’t select a deployment, no actions appear when the user clicks Add. In addition, the component is empty unless other RecordActions exist for the record.

4.  Save your Lightning page.

    If needed, activate the page and assign it to your app.

**See Also**

- [_Salesforce Help_: Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/articleView?id=lightning_app_builder_customize_lex_pages.htm)
