---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d380cf3443db4be38c6b870a9e961492a9911fd1ee4b5a583c6eba74e3df711
title: Group Benefits App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_group_benefits_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_group_benefits_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30d5909ec35e3046d993b19fd6a30981b297c69c8ed652a504bda5f7a5f34801
description: Give internal insurance sales agents a centralized location where they can track leads, create quotes, manage enrollment census data, and enroll group members and dependents in selected insurance plans.
products:
  - Health
release: "264"
---
# Group Benefits App

Give internal insurance sales agents a centralized location where they can track leads, create quotes, manage enrollment census data, and enroll group members and dependents in selected insurance plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, the Insurance managed package, and the Insurance Industries Extension managed package</td></tr></tbody></table>

The Group Benefits app brings essential sales tools and metrics together in one place. From the home page, users have quick access to active accounts, opportunities, quotes, and contracts. They can easily navigate to related insurance policies, products, and contacts.

![Group Benefits app home page and navigation menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_group_benefits_home.png)

- Account, opportunity, quote, and contract page layouts are tailored to the needs of sales agents.
- Customizable workflows walk agents through steps to create quotes for small group plans, generate quote documents, and complete enrollment for small and large group plans.
- Create a document template for small group quotes and then clone and customize it to meet various business requirements.

The Group Benefits app is included with Health Cloud. To use the Group Benefits workflows for document generation, small group quoting, and enrollment, you must have the Insurance and Insurance Industries Extension managed packages installed. You must also have the Omnistudio Managed Package Runtime setting disabled.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Don't install the Insurance managed package if you previously installed the Omnistudio managed package in your org. Having both packages installed results in duplicate components, and the Group Benefits app doesn't work in orgs with duplicate Omnistudio components. If your org already has the Omnistudio package installed and you want to install Insurance, contact Salesforce support.

- **[Give Users Access to the Group Benefits App Components](https://help.salesforce.com/s/articleView?id=ind.hc_admin_group_benefits_app_user_access.htm&release=264.0.0&type=5)**  
    Give admins the required permissions to set up the app, and internal insurance sales agents the permissions required to use the app and its components.
- **[Get Your Org Ready for the Group Benefits App](https://help.salesforce.com/s/articleView?id=ind.hc_admin_group_benefits_app_prereq.htm&release=264.0.0&type=5)**  
    Make sure you have the required managed packages installed, set up the account and contract pages, configure the security settings required by app components, and verify Omnistudio settings.
- **[Configure the Group Benefits Document Generation Omniscript for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_group_benefits_app_document_generation.htm&release=264.0.0&type=5)**  
    The Document Generation Omniscript creates documents in .pdf and .docx format based on a template. Configure the Omniscript with details about your document template. To meet specific business requirements, you can customize the Omniscript and the template used to create quote documents. You can also create versions of the template to use in other document generation workflows.
- **[Configure the Group Benefits Small Group Quoting Omniscript for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_group_benefits_app_small_group_quote.htm&release=264.0.0&type=5)**  
    The Small Group Quoting Omniscript creates a quote for a small group plan. Configure the Omniscript with details about the custom Producer field and the document generation Omniscript. To meet specific business requirements, you can customize the Omniscript.
- **[Configure the Group Benefits Enrollment Omniscript for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_group_benefits_app_enroll.htm&release=264.0.0&type=5)**  
    The Enrollment Omniscript for Group Benefits uploads group benefits plan enrollment data with census members and dependents. To use the Omniscript, customize the enrollment flow included in the Insurance Industries Extension managed package, and create a batch job to process bulk enrollment requests asynchronously. Then activate the Enrollment Omniscript. To meet specific business requirements, you can customize the Omniscript.
- **[Set Up the Group Benefits App Home Page and Record Pages](https://help.salesforce.com/s/articleView?id=ind.hc_admin_group_benefits_app_home_record_pages.htm&release=264.0.0&type=5)**  
    Give internal sales agents access to small group quoting and enrollment workflows by adding actions to the Action Launcher on the Group Benefits app home page and record pages. Add the Small Group Quoting and Group Benefits Enrollment OmniScripts to custom tabs on the account and opportunity pages. Add census management, enrollment, and mid-term adjustment components from the Insurance managed package to the account and quote pages.
- **[Add the Small Group Quoting Workflow from Health Cloud to an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.hc_admin_group_benefits_app_quote_experience.htm&release=264.0.0&type=5)**  
    Add the small group quoting workflow to the portals used by your external insurance agents and brokers.
- **[Use the Group Benefits App](https://help.salesforce.com/s/articleView?id=ind.hc_group_benefits_app.htm&release=264.0.0&type=5)**  
    Manage your book of business efficiently with a 360-degree view of group benefits sales. With the Group Benefits app, track leads, create quotes, manage enrollment census data, and enroll group members and dependents in selected insurance plans in one place.