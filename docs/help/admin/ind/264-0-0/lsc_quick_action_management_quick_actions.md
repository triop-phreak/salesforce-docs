---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00ee819f89f9dfb86717a4d55f66d4bcacf4decc9e4cf8a28a5bd15c71834732
title: Quick Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management_quick_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_quick_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5973fd69d22d60d495428cb2ad0a49e098d678ae0b24e60cb1f97241f58fa703
description: Quick actions provide access to common tasks from areas without page layouts, such as the home page, Calendar, and Search.
products:
  - Life Sciences
release: "264"
---
# Quick Actions

Quick actions provide access to common tasks from areas without page layouts, such as the home page, Calendar, and Search.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Configure quick actions in the Admin Console. You don't need a standard action to configure a quick action.

If you add actions to the **Quick Actions in the Salesforce Classic Publisher** section of the page layout, they appear only in the Life Sciences Cloud mobile app. If you add actions to the **Salesforce Mobile and Lightning Experience Actions** section, they appear in both the Life Sciences Cloud mobile app and on the web.

## Quick Action Locations

Configure quick actions to appear in these locations.

- **Home Page**. Actions appear on the mobile app home page.
- **Next Best Customer**. Actions show in the Next Best Customer window, under the account details.
- **Calendar**. Actions show in the visit preview window.
- **Search**. Actions appear in the accounts list after tapping the ellipsis button.
- **Visit**. Actions appear on the Visit Engagement page. This page currently supports only the Report Compliance Activity action.

## Home Page

To configure home page actions in the Admin Console, use quick actions or custom actions because they don't use a page layout. Home page actions don't require a standard action.

Supported home page actions:

- New Visit
- Inquiry
- Share Content
- Email
- Create Medical Insight (requires turning on InsightCaptureFromAccount in Insight Settings)
- Custom Actions: URL, App, Utterance

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note GoTo Visit Actions aren't supported on the home page.

The app fetches the home page quick actions when:

- Set Location to `Home`.
- Set Entity to `HomePage`.
- Specify a profile or permission set.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important If both Profiles and Permission Sets are empty, the action doesn't appear on the home page.

The app fetches the home page Custom Actions when:

- Set Location to `HomePage`.
- Set Entity Type to `HomePage`.

## Visit and Visit Engagement

To add Visit Record Page actions, use the Visit page layout or the Visit Lightning Record Page, depending on whether dynamic actions are turned on.

The app gets Visit Engagement actions from the actions configured on the account object. Only a small subset of actions appear on the Visit Engagement page. See [Supported Actions on Mobile](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_supported_actions.htm&release=264.0.0&type=5 "When planning your configuration, use this list of supported actions to learn which actions appear in each area of the Life Sciences Cloud mobile app.") for the supported actions.

To configure quick actions on the Visit Engagement page, set the **Location** to `Visit`.

## How Quick Actions Are Filtered

The app uses these steps to filter quick actions:

- Gets actions based on the location from which the user opens them.
- Creates a list of actions by matching the mobile user's Salesforce profile name to the Profiles field. If the Profiles field is empty, the app doesn't return actions for this criteria.
- Keeps actions where at least one of the user's assigned permission sets matches the Permission Sets field. If the Permission Sets field is empty, the app doesn't return actions for this criteria.
- Combines the profile and permission set lists using OR logic, and includes the action if there's a match on either list.
- Removes duplicate actions. The unique key is a combination of Action Name, SObject, and Record Types. The app treats two records with the same action name and object but different record types as distinct.
- Applies action sorting using the Sort field in ascending order.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The list view and floating action wheel match the action order on your page layout. If you use dynamic actions, they match the Lightning record page instead. For Quick Actions, the app follows the **Sort** field in ascending order, so lower numbers appear at the top of the action wheel.

## Rendering Rules

The rendering rules for Quick Actions differ depending on the location.

 
| Location | Rendering Rule |
| --- | --- |
| Home page and iPad layouts not driven by a Flexipage (such as the calendar's visit preview, the account list view, and Next Best Customer) | A Quick Action isn't required on the page layout. |
| Record Lightning page | For standard quick actions, Quick Action metadata isn't required. When you configure quick actions in the mobile page layout, the app shows the action if its name matches a supported action. Lightning Mobile Runtime (LMR) consideration: The record page shows quick actions configured in the Salesforce page layout. For inline LWC components embedded in record page tabs, define a Quick Action on the object in Object Manager with a Name field that matches the component name. Adding the action to a page layout isn't required. |

## Known Considerations

- **Duplicate actions**: The app filters duplicate quick actions that use the action name and object. If you leave the object field blank on an action, the system treats it as distinct from other actions with the same name, which can result in duplicate actions.
- **Hardcoded action type variants**: All actions have multiple hardcoded name variants (for example, `Namespace_survey` and `survey`) to support both namespaced and non-namespaced orgs. Both variants open the same custom component.
- **Inline LWC components on record pages require a matching Quick Action**: For an inline LWC component to appear in a record page's tabs on the iPad app, define a Quick Action on the object in Object Manager with a Name field that matches the component name. For example, a component named `lscMobileInline_HelloWorld` requires a Quick Action with the name `lscMobileInline_HelloWorld`. Adding the action to a page layout isn't required. This applies to any object where the inline component is deployed and doesn't apply to LWC quick actions or components on the Home Page.