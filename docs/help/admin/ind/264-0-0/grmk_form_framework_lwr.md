---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca24a38857df58a33753cce1b0ab636c6ba260674629d9f5b0cede9a5306a3a7
title: Form Framework Components on LWR Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_form_framework_lwr.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework_lwr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9da8533d20392df10a39e3e02a585861624a1b0c100bd02f9dd38ea7f727b25
description: Form Framework components show an application on a Lightning Web Runtime (LWR) site as a list of sections or on one screen.
products:
  - Cross Cloud
release: "264"
---
# Form Framework Components on LWR Sites

Form Framework components show an application on a Lightning Web Runtime (LWR) site as a list of sections or on one screen.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

Lightning Web Runtime (LWR) sites use Form Framework Lightning web components (LWC). Your existing application stage definitions, application render methods, Omniscripts, Flexcards, and flows work with these components. Aura sites continue to use the existing Aura components. Because the Grantmaking Experience Cloud template is an Aura template, add these LWCs only to an LWR site.

Form Overview

Lists the section on the parent record and groups required and optional sections. Applicants can edit or view each section from the list.

Form Review

Shows the whole form on one screen. When the applicant completes a section, the component opens the next section.

Form Section

Shows one section with the Omniscript, Flexcard, or flow configured on that section’s render method.

## Publishing Requirements and Limits for LWR Sites

- When you publish, the site collects the active Omniscript, Flexcard, and flow versions that the application stage definitions use. The site includes only the active version of an Omniscript or Flexcard. When you activate a new Omniscript with the same type, subtype, and language, or a Flexcard with the same name, the previous version becomes inactive.
- Publish the site again after you:
    - Create or activate an Omniscript, Flexcard, flow, or any custom LWCs that those elements use.
    - Create or edit an application render method or application stage definition.
    - Add an intake form section that points to a different stage definition.
- If you change forms or flows often, publish after each change, or keep your site on Aura. Form Framework supports up to 1,000 Omniscripts, Flexcards, and custom LWCs on LWR sites. If your site requires more resources, then use an Aura site template.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-form_framework-264-0-0-production-enus/01f694db-93f8-4493-b998-f6f2bb506a75/images/icon_note.png)

Note Until you publish, your site shows invalid-component errors.

- **[Add Form Framework Components to an LWR Site](https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework_add_lwr_comps.htm&release=264.0.0&type=5)**  
    Add Form Overview, Form Review, and Form Section components so applicants can complete and review forms on your Lightning Web Runtime (LWR) site.

#### See Also

- [New Publishing Model for LWR Sites](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/template-differences-publish.html)