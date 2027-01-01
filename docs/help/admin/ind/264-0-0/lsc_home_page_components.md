---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f64e1f7b2567be4830289cfff0f0ab367c1a1d55b73949a4410fc2e79bf4754e
title: Home Page Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_home_page_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_home_page_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7dc62f66debb56bfe4800502b6fe53bb2b7aa374b7db622c5db8614aa67b441
description: The Life Sciences Cloud for Customer Engagement home page supports various Lightning components that help your users through their daily work.
products:
  - Life Sciences
release: "264"
---
# Home Page Components

The Life Sciences Cloud for Customer Engagement home page supports various Lightning components that help your users through their daily work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Life Sciences supports only the Standard Home Page template. The Life Sciences Cloud mobile app shows only the components in the main region and doesn't show components in the sidebar. Most components fill the entire page in the mobile app, but some components take up only 50% of the page.

## Activity Plan by Product

To show each user’s specific goals so that they can align their work with the overall company strategy, use the Activity Plan By Product component. Select a plan cycle type, such as AccountGoal or WeightedTerritoryGoal. See Add the Activity Plan Lightning Component to the Home Page in [Activity Plan Home Page](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_home_page.htm&release=264.0.0&type=5 "The home page of the Life Sciences Commercial app gives sales representatives and managers a data-rich view of their activity plan goals. The embedded Activity Plan component pairs a high-level goal summary with a granular, product-by-product performance view, set as the default experience to surface strategic goals. Apply filters to compare actual and potential goal completion rates.").

In the Life Sciences Cloud mobile app, the Activity Plan By Product component fills only 50 percent of the page.

## Agentforce Welcome

Show an Agentforce search bar and up to 5 predefined utterances by using the lsAgentforceWelcome component. For example, to help your users work efficiently, define utterances such as “Show me declining prescribers” and “HCPs to meet with next.” When users select an utterance, it’s entered as an Agentforce prompt. See [Agentforce and Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&language=en_US).

You can provide localized utterances rather than English-only text. To localize a predefined utterance, create a custom label and reference it in the Utterance property by wrapping the custom label name in braces: {LabelName}. At runtime, the Life Sciences Cloud mobile app resolves the braces reference to the label's translated value for the user's language instead of showing the literal text. For example, create a custom label named ShowDecliningPrescribers, and then set the utterance to {ShowDecliningPrescribers}. See [Localize Predefined Prompts in the Agentforce Welcome Component](https://help.salesforce.com/s/articleView?id=ind.lsc_home_page_localize_agentforce_utterances.htm&release=264.0.0&type=5 "Show the predefined prompts (utterances) in the Agentforce Welcome component in each user's language on the Life Sciences Cloud mobile app home page. Reference a custom label from the Utterance field so that localized users see the prompt in their preferred language instead of English-only text.").

This component is supported only in the Life Sciences Cloud mobile app. Lightning App Builder shows a placeholder instead of previewing the component.

## Home Office Announcements

To show important communications from headquarters or the home office so that users are up to date on the latest news, use the LSC Home Announcements component.

To populate the announcements in the component, create app alerts that use the Announcement type. If needed, customize the app alert with extra HTML. We recommend that you add a trusted image URL to each announcement. Expired alerts are removed from the Home Announcements component automatically. See [Create an App Alert](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_create_alert.htm&release=264.0.0&type=5 "App alerts are contextual notifications that appear in the Notifications experience and in specific areas of the application. When you create an alert, select a context type to control where the alert appears: Global, Object, and Tab. You can also include an additional message to provide links, actions, or tags that guide users toward their next steps.") and [Additional Message for App Alerts on Mobile](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_enhance_alerts_additional_message_field.htm&release=264.0.0&type=5 "Use the Additional Message field on App Alerts and Record Alerts to enhance alerts with structured, actionable content. This field supports formatted text, navigation links, external action buttons, and categorization tags in the alert. By supporting rich messaging and contextual actions, the field enables users to understand the notification and take the next step directly from the alert interface.").

## Next Best Customer

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If your org uses the NbcTopResults component, we recommend replacing it with the updated Life Sciences Next Best Customers component for the best experience.

To show a ranked list of the top prioritized accounts in the territory each day so that users can maximize the impact of each interaction, use the Life Sciences Next Best Customers component. In the component properties, choose how many accounts to show. See [Next Best Customer](https://help.salesforce.com/s/articleView?id=ind.lsc_next_best_customer.htm&release=264.0.0&type=5 "With the Next Best Customer scores, your field reps can identify the highest priority accounts for their next engagement. Next Best Customer leverages user-configured data, such as engagement history and territory alignment, to rank the accounts that are most likely to respond, so your reps can maximize the impact of each interaction.").

When you configure quick actions, users can also start engagement activities such as creating a visit or sending an email directly from their workflow. Quick actions are supported only in the Life Sciences Cloud mobile app in the rationale view.

To calculate distances to the physician's address accurately, [activate data integration rules](https://help.salesforce.com/s/articleView?id=sales.ddc_data_integration_rule_activating.htm&language=en_US) on the Contact Point Address object. Data integration rules use Google Maps API to calculate the address's geolocation data: latitude, longitude, and location accuracy. Salesforce calculates the distance from an account's preferred contact point address to the user's location. If there’s no preferred address, the distance is calculated by using the account's primary contact point address instead.

Users can also update geolocation data manually by selecting **Check for New Data** from the contact point address record's action menu. In the Data Status window, the Update button refreshes the data.

## Notifications and Recommendations

To show users important alerts, notifications, and recommendations directly on the home page, use the Notifications List component. In the component's properties, choose how many notifications to show. To populate the alerts in the component, create App Alerts that use the Notification and Recommendation types. See [Create an App Alert](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_create_alert.htm&release=264.0.0&type=5 "App alerts are contextual notifications that appear in the Notifications experience and in specific areas of the application. When you create an alert, select a context type to control where the alert appears: Global, Object, and Tab. You can also include an additional message to provide links, actions, or tags that guide users toward their next steps.").

To show an app alert in the Home page, set the app alert's Display Context Type field to **None**.

This component is supported only on the desktop site. In the Life Sciences Cloud mobile app, notifications appear in the message pane.

## Up Next Agenda

On the desktop site, use the UpcomingAgenda component to show users a list of their upcoming visits, times off territory, and general events.

## Up Next Map

Use the UpNextMapDisplay component to show users a list of their upcoming visits, times off territory, and general events. Users also see their upcoming visits on a map. Users who turn on location services can also see their distance from the upcoming visits on the map and their estimated time of arrival.

A visit appears in the Up Next Map component only when the visit meets all of these conditions:

- The visit is in the currently selected territory.
- The visit's end time is in the future.
- The visit isn't submitted or completed.
- The visit isn't a child visit.

The component is scoped by territory, not by the logged-in user. Users see all the visits that meet these conditions in the selected territory, including visits that other users own.

In the component’s properties, set the timing for visit reminders on the device's lock screen. Do Not Disturb reminders open the iPad settings so that users can turn on Do Not Disturb before the visit. Event reminders open the Life Sciences Cloud mobile app.

This component is supported only in the Life Sciences Cloud mobile app. Lightning App Builder shows a placeholder instead of previewing the component. In the mobile app, the component shows only the first 5 distinct days that have visits.

**How the Life Sciences Cloud mobile app determines the map pin location**

The map pin for a visit is placed at the visit account's contact point address (CPA). To resolve the pin's coordinates, the app uses the first available source in this order:

1. The latitude and longitude on the contact point address record, when both values are present and non-zero.
2. A previously cached geocode result for the same address text, stored on the device.
3. On-device forward geocoding of the CPA address text (the full address: street, city, state, and ZIP or postal code) through the device's geocoding service. This step happens only when the device is online.

If there's no address text, or geocoding isn't possible (for example, the device is offline and no cached result exists), no pin appears for the visit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The contact point address latitude and longitude are calculated in the org, not on the device. The Life Sciences Cloud mobile app downloads whatever latitude and longitude values are on the CPA record during sync, so a device sync is required to pull the latest coordinates after the record is updated in the org. To populate these values in the org, [activate data integration rules](https://help.salesforce.com/s/articleView?id=sales.ddc_data_integration_rule_activating.htm&language=en_US) on the Contact Point Address object, as described in the Next Best Customer section.

Because the app falls back to geocoding the address text, a pin can still appear after the latitude and longitude are cleared from the CPA record, as long as the street, city, state, and ZIP or postal code are still present. Clearing the address text as well removes the pin, because there's nothing left to geocode.

## Visits to Submit

Use the UnsubmittedVisits component to help users quickly identify the visits that they submit to stay compliant. Users see the visits that they created, that are aligned to their current active territory, and that remain in the planned state after their planned end time has passed. The component orders visits by date from oldest to newest, and child visits aren't included in the list.

Users can also see details about each visit, including the planned start and end times, the primary account, the place ID, the channel, and whether it was a group visit. See [Visit Management](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management.htm&release=264.0.0&type=5 "Use Visit Management to plan, execute, and record visit details while meeting compliance requirements. Your users can seamlessly share content, distribute samples, and capture signatures across both mobile app and desktop site.").

In the Life Sciences Cloud mobile app, the UnsubmittedVisits component fills only 50 percent of the page.

## Standard Salesforce Components

The Life Sciences Cloud for Customer Engagement home page also supports standard Lightning components.

- To show lists of important records directly on the home page, add a List View component. In the Life Sciences Cloud mobile app, users see up to 5 records in each list.
- To add other relevant content or messages to the home page, use a Rich Text component.
- To help users visualize important data, use the standard Dashboard and Report Chart components. To show reports and dashboards on the home page in the Life Sciences Cloud mobile app, turn on report settings from the Admin Console. See [Reports and Dashboards Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_reports_dashboards.htm&release=264.0.0&type=5 "Use reports and dashboards to deliver information to your Life Sciences Cloud mobile app users in the ways that work best for them.").

For information about these and other components, see [Standard Lightning Page Components](https://help.salesforce.com/s/articleView?id=platform.lightning_page_components.htm&language=en_US).