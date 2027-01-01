---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fcbdaf2e8ecffe4ce839bff5a07bb479baec70d3c5925baaeedadbf2115d5f4f
title: Report and Dashboard Considerations for Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_analytics_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_analytics_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf0459e81e0635bda97ffcfc6fe24610beb2bf81932b5b34a3f9c90ea2936e38
description: If the Reports and Dashboards tabs are exposed in the Experience Cloud site, external users can access reports and dashboards.
products:
  - Experiences
release: "264"
---
# Report and Dashboard Considerations for Sites

If the Reports and Dashboards tabs are exposed in the Experience Cloud site, external users can access reports and dashboards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura and Visualforce sites</a></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)

Important To allow external users to create and edit reports, your org must use the enhanced sharing model.

You can give permission to create and edit reports to Experience Cloud site users with the following licenses:

Experience Cloud site licenses:

- Customer Community Plus
- Customer Community Plus Login
- Partner Community
- Partner Community Login
- Lightning External Apps Plus

Portal licenses:

- Customer Portal Manager
- Customer Portal Manager Custom (for Enterprise Administration users)
- Customer Portal Manager Standard
- Customer Portal Manager User
- Gold Partner
- Ideas Only Portal
- Overage Customer Portal Manager Custom
- Overage Customer Portal Manager Standard
- Partner
- Silver Partner (“Export Reports” permission isn’t available to this license)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note

- These permissions aren’t available to high-volume user licenses, such as Customer Community, High Volume Customer Portal, Service Cloud Portal, and Authenticated Website.
- External users with legacy portal licenses can create and edit reports in Experience Cloud sites, but not in portals.
- Users with Customer Account Portal, Partner Central, and Customer Service templates can create, edit, and delete reports in Experience Cloud sites. If you don’t see the New Report button, enable reports and add the Report List page to your site. If the button doesn’t appear after you enable Reports, republish your site.
- Objects that don’t have a sharing rule for external users can’t be accessed by external users with the licenses listed. If an object is set to Public Read and no sharing rule is present, it shows an error on the report when accessed by the external user.
- Objects that don’t support standard sharing (using Sharing settings) aren’t visible in reports intended for external users.

After you grant permission to your external users, they still can’t:

- Schedule reports or dashboards for email and refresh at a specific date and time
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note The refresh button isn’t available in Experience Builder sites accessed through mobile devices.
- Create, edit, or view reports in the Unfiled Public Reports folder

All role-based external users in your Experience Cloud site can refresh dashboards set up with “Run as specified user” and “Run as logged-in user” up to 1,000 times daily per org. Scheduled and automatic refreshes don’t count against the limit. There is no refresh limit for internal users.

All role-based external users can be selected for the “Run as specified user” option.

#### See Also

- [Create a Report from Your Site with Report Builder](https://help.salesforce.com/s/articleView?id=experience.networks_report_builder_page.htm&release=264.0.0&type=5 "With the new Report Builder page, external users can create, edit, and delete reports directly from their Experience Cloud site.")