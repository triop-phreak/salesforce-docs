---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f757625064eea8c25f0f42d5c6b9ac5ffec0a8a8fe40faee05ae570bcbff2de5
title: Add Form Framework Components to an LWR Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_form_framework_add_lwr_comps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework_add_lwr_comps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ed944843b11d838e855bb3da64c41072fbe1cb55c394422c435cf884b5b6ef5
description: Add Form Overview, Form Review, and Form Section components so applicants can complete and review forms on your Lightning Web Runtime (LWR) site.
products:
  - Cross Cloud
release: "264"
---
# Add Form Framework Components to an LWR Site

Add Form Overview, Form Review, and Form Section components so applicants can complete and review forms on your Lightning Web Runtime (LWR) site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

Before adding Form Framework components to your LWR site, make sure you have these prerequisites in place:

- These records created:
    - Application render methods
    - Application stage definitions
    - Action plan template
- Active OmniScripts and FlexCards. Your LWR site uses only the active version.

1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**.
2. If you don’t have an LWR site, create one.
    1. Click **New**.
    2. Select **Build Your Own (LWR)**, and then click **Get Started**.
    3. Enter a name and a URL, and then click **Create**.
3. In Workspaces, go to **Administration** | **Settings**, and then click **Activate**.
4. Click **Builder**.
5. Create an object page for the parent record of the form you want on your site. For example, Application Form, Application Form Evaluation, Funding Award Requirement, or any other parent record compatible with Form Framework.
    1. From the Pages menu, click **New Page** | **Object Pages**.
    2. Select the object for the page you want to create.
    3. Click **Create**.
6. Open the detail page of the parent record you created, for example, the Application Form Detail page.
    1. Add the **Form Overview** component to the page.
    2. In the component properties panel, set **Record ID**, **Parent Record**, and the related list fields.
7. Below Form Overview, add the Form Review component and set the same properties.
8. Create an object page for the child section record of the parent record you want on your site. For example, Intake Form Section or Funding Award Requirement Section.
    1. From the Pages menu, select **New Page** | **Object Pages**.
    2. Select the object for the page you want to create.
    3. Click **Create**.
9. Open the detail page of the child record you created, for example, the Intake Form Section Detail page. Add the Form Section component. Adjust these settings in the component properties panel.
    - Leave record ID as {!recordId}.
    - For Render Method, select when the page uses the view version of the section. To show that version after the applicant submits the section, select **View if Submitted**.
10. Click **Publish**.
    
    Publishing adds the active Omniscript, Flexcard, and flow versions that your sections use. Sections load only the versions included in that publication.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-form_framework-264-0-0-production-enus/01f694db-93f8-4493-b998-f6f2bb506a75/images/icon_note.png)

Note If any of the values in the component properties are empty, your site shows an error page when an applicant opens a form.

To avoid invalid-component errors, publish the site whenever you:

- Create or activate an Omniscript, Flexcard, or flow version.
- Create or edit an application render method or an application stage definition.
- Add an intake form section that points to a different stage definition.