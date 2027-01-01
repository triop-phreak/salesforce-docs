---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4108772d973ce0de5cb8b9a6e1d7597a4db673a3fbd527bda7b3c9ea7c142ddd
title: Compare the Life Sciences Cloud Mobile App and Desktop Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_mobile_desktop_comparison.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_mobile_desktop_comparison.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf80053b72865c851e1de47b37a4a32f0076d103d30cbeceeede0e87419c630c
description: Here are some highlights of how the Life Sciences Cloud mobile app compares with the desktop site.
products:
  - Life Sciences
release: "264"
---
# Compare the Life Sciences Cloud Mobile App and Desktop Site

Here are some highlights of how the Life Sciences Cloud mobile app compares with the desktop site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

This page highlights how the UI and features differ between the Life Sciences Cloud mobile app and the desktop site. It doesn't cover platform execution behavior, such as how and when automations like Apex triggers, flows, and validation rules run on each experience. For those differences, see [Supported Platform Features and Components in Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=ind.lsc_supported_platform_features_components.htm&release=264.0.0&type=5 "Learn which automation features Life Sciences Cloud supports in Lightning Experience and which automation features the Life Sciences Cloud mobile app supports. Also, learn which Salesforce Platform features, Lightning templates, and standard Lightning page components the Life Sciences Cloud mobile app supports."), which documents the Salesforce Platform features, automations and Lightning components that the Life Sciences Cloud mobile app supports.

## Account Management

   
| Feature | Where | Life Sciences Cloud Mobile App | Desktop Site |
| --- | --- | --- | --- |
| Account Address field map | Contact Point Address records | The map isn’t available. The field shows as plain text. | Available. The field includes a clickable address hyperlink or the Google Maps preview functionality. |
| Affiliations | Affiliated Account Summary modal | Both the Account tab and the Account Plans tab are available in the mobile. | Only the Account tab is available on the web. |
| Affiliations field set columns | Affiliations table (list) view | Shows only fields on the Provider Affiliation object. Cross-object fields (such as Account fields) aren't supported and don't appear. Limited to 4 field set columns (plus Account). | Shows all field set columns, including cross-object fields. No column limit. |
| Account Search | Auto-calculated fields, such as Healthcare Provider's Specialties field in Advanced Search | Not visible. Auto-calculated fields are rendered as read only in the iPad. | Visible |

## Engagement Planning

   
| Feature | Where | Life Sciences Cloud Mobile App | Desktop Site |
| --- | --- | --- | --- |
| Account Plan | Account Plan Stakeholder related list | Not Available | Available |
| Account Plan | Account Plan Stakeholder related list | Not Available | Available |
| Account Plan | Rich area text fields | Not Available. Rich area text fields are shown in plain text format with HTML tags. | Available |
| Create Account Plan, Account Plan Objective, and Action Plan records | Account Plan, Account Plan Objective, and Action Plan records | Available online only. Users can view and edit these records offline, but creating them requires an internet connection. | Available |
| Assign or Unassign Participant button | Account Plan Stakeholder related list dropdown | Available | Not Available. [If configured](https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_configure_quick_action_buttons.htm&release=264.0.0&type=5 "Configure quick action buttons to let account managers add stakeholders to an account plan and connect participants and stakeholders."), the Assign or Unassign Participant button is available on the highlights panel of the Account Plan Stakeholder record page. |
| Assign or Unassign Stakeholder button | Account Plan Participant related list columns dropdown | Available | Not Available. [If configured](https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_configure_quick_action_buttons.htm&release=264.0.0&type=5 "Configure quick action buttons to let account managers add stakeholders to an account plan and connect participants and stakeholders."), the Assign or Unassign Stakeholder button is available on the highlights panel of the Account Plan Participant record page. |
| Account Plan Relationship object | Custom settings included in Account Plan Relationship object's validation rules | Not Supported. | Supported. |
| Activity Plan Review tab | Home page | Available online only. [Admins must configure the tab](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_create_tab.htm&release=264.0.0&type=5 "Streamline the activity plan review cycle and help your users easily review the plan by creating a centralized, dedicated tab in the Life Sciences Commercial app or the Life Sciences Cloud mobile app. Grant access to the appropriate user profiles to make sure that this tab is visible only to your sales teams. Sales representatives can view, review, and request changes in the activity plans, while managers can view, approve, and update the activity plans, all from one place. Set up the tab on the mobile app so your sales teams can review and submit plans on the go. The Field Review phase is optional. If you decide not to allow it, you can manually set the status of the plan cycles to Approved."). | Available. [Admins must configure the tab](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_create_tab.htm&release=264.0.0&type=5 "Streamline the activity plan review cycle and help your users easily review the plan by creating a centralized, dedicated tab in the Life Sciences Commercial app or the Life Sciences Cloud mobile app. Grant access to the appropriate user profiles to make sure that this tab is visible only to your sales teams. Sales representatives can view, review, and request changes in the activity plans, while managers can view, approve, and update the activity plans, all from one place. Set up the tab on the mobile app so your sales teams can review and submit plans on the go. The Field Review phase is optional. If you decide not to allow it, you can manually set the status of the plan cycles to Approved."). |

## Intelligent Content

   
| Feature | Where | Life Sciences Cloud Mobile App | Desktop Site |
| --- | --- | --- | --- |
| Search, tag, and filter presentations | Content Library | Available | Available |
| Search by using conceptual terms and phrases while online with Data 360 | Content Library | Available | Available |
| Mark presentations as favorites | Content Library | Available | Available |
| Create custom presentations | Content Library | Available | Available |
| Get recommended presentations | Content Library | Available | Available |
| Send presentations as links in emails | Content Library | Available | Available |
| Send presentations as email attachments | Content Library, Presentation Player | Available | Not Available |
| Use drawing tools | Presentation Player | Available | Available |
| Capture healthcare professional (HCP) feedback | Presentation Player | Available | Available |
| View presentations in preview and training mode | Presentation Player | Available | Available |
| View interactive presentations | Presentation Player | Available | Available |
| View presentations with simple dynamic content, such as variables | Presentation Player | Available | Available |
| View presentations with advanced dynamic presentation content, such as embedded surveys, querying records, and updating records | Presentation Player | Available | Available |
| Track presentation metrics | Presentation Player | Available | Available |

## Lists and Filters

   
| Feature | Where | Life Sciences Cloud Mobile App | WEB |
| --- | --- | --- | --- |
| Next Best Customer Predefined Filter | Account Lists and Filters | Available | Not Available |
| Set the Default Sort Order at Filter Level | Account Lists and Filters | Available | Not Available |
| Share Filters and Routines | Account Lists and Filters | Not Available | Available |
| Export an Account List as CSV | Account Lists and Filters | Not Available | Available |
| Pin an Account List as Preferred | Account Lists and Filters | Not Available | Available |
| Clone a Filter | Account Lists and Filters | Not Available | Available |
| Static List Creation | Account Lists and Filters | Click **Select** to enter edit mode, select multiple accounts, and drag them to the Create New List box. | There are two ways to create a static list: 1. Select multiple accounts, then click **Add to List** to create a list. 2. Click Find and Add to Lists, then in the window, select multiple accounts to add them to a list. |
| Lookup and Related Field Rendering | Account Lists and Filters | Lookup fields referencing a single related record appear as clickable hyperlinks that open the related record. Fields configured with relationship syntax (for example, `__r.Name`) sometimes don't appear in the mobile app. | Lookup fields show the Salesforce record ID or the configured field value as plain text. Related record values don't appear as hyperlinks. |