---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c493cacb8cde4ef1b55d207fa908266ccfc84a017bd0420cc92f177485b557f8
title: Set Up Partner Community on Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_setup_partner_community_on_experience_cloud_sites.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_setup_partner_community_on_experience_cloud_sites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f881e3d3c0950b100939203608c334b21ea15d56008ca8f94e0097a5ea8c0c3e
description: Extending the scope of work order estimation to be used by the partners on the Experience cloud sites.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Partner Community on Experience Cloud Sites

Extending the scope of work order estimation to be used by the partners on the Experience cloud sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View edition availability</a>.</td></tr></tbody></table>

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To set up partner community on Experience Cloud sites: | Work order estimation experience user |

Before you begin, [Set Up Foundational Features](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_foundational_setup.htm&language=en_US). Create a [community site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&language=en_US) on the Experience Cloud site for partners. On this site, enable partner accounts and users, and add members. Once the community site is ready, the pages are created in it.

1. From the App Launcher, find and select **Flows**.
2. Clone **Create Work Estimation** flow with name **Work Estimation Community**.
3. Select the **Work Estimation Community** flow and click the dropdown menu on it.
4. Select **Edit Access** to open the Profiles page.
5. Click the checkbox, **Override default behavior and restrict access to enabled profiles or permission sets**.
6. Select the **Partner Community User** from the available profiles and Add it to the enabled profiles.

- **[Configure Work Estimation Flow for Partner Community](https://help.salesforce.com/s/articleView?id=xcloud.aslm_enable_work_estimation_flow_for_partner_community.htm&release=264.0.0&type=5)**  
    Partners can perform work order estimation for Asset Service Lifecycle Management (ASLM) from the community site. Create and assign customized permissions and buttons to launch the work estimation flow on the community site.
- **[Set Up DocGen For Partner Community](https://help.salesforce.com/s/articleView?id=xcloud.aslm_docgen_setup_for_partner_community.htm&release=264.0.0&type=5)**  
    Make information sharing and collaboration easier with document generation on the community site.
- **[Set Up Pricing for Partner Community](https://help.salesforce.com/s/articleView?id=xcloud.aslm_pricing_setup_for_partner_community.htm&release=264.0.0&type=5)**  
    Get the customized pricing outcome on the community site. Update the pricing procedure, configure the user profile with the necessary permissions, and grant API access on the community site.