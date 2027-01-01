---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 702bac558c486a32ce920adbd7cc57d0799768b7d1af9e14e7437f2351250dd0
title: Considerations for Changing Your Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_template_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_template_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e1d92fe688e8a755bec97fc0952459c6a1f999de7458ef5bc8e205728db9c62
description: Changing your template affects site navigation, branding, and customizations.
products:
  - Experiences
release: "264"
---
# Considerations for Changing Your Template

Changing your template affects site navigation, branding, and customizations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Apart from the Help Center template, we don’t recommend changing from one Experience Builder template to another. So for example, avoid changing from a Customer Service template to a Partner Central template. Although the functionality is available for these templates, we recommend that you start afresh with a new template instead. If you do change from one template to another and lose your customizations, Salesforce Customer Support is unable to assist you.

- When you change your template, Salesforce object data carries over, but branding and component customizations don’t. As a result, you must reconfigure any customizations in the new template.
- Changing the template updates the available options in Experience Workspaces. To view all available options regardless of template selection, select **Administration** | **Preferences** | **Show all settings in Workspaces**.
- Your Experience Cloud site URL changes when switching from a Salesforce Tabs + Visualforce template to any other template type. Specifically, /s is appended to the site URL. Be sure to update any links to your site with the updated URL.
- In active Experience Cloud sites:
    - When you switch to an Aura template, your template change is saved in a draft version. Use the draft version to further customize your site in Experience Builder. Your site is updated only after you publish your changes.
    - When you switch to the Salesforce Tabs + Visualforce template from any other template, your changes immediately reflect in your active site. In this scenario, we recommend that you deactivate your site before you change your template. After you’ve made all your changes, reactivate the site.
    - If your template is listed as None, then you’re not using a predefined template or you’re using a modified version of one.
- After importing a B2B Commerce template, the My Account and Lists options on navigation menus, such as the Customizable User Profile Menu, require some follow-up. Edit the menu and reconnect these options with their pages.
- Template changes aren’t supported in Lightning Web Runtime (LWR) templates.