---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c7748e3b6d5897a15558677b2b1cb76dec4b092b66c51d34f508fd7e6c64f44
title: Presentation Player Functions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_player_functions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_player_functions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: beb35438f7f9936d0f6b93d2f4707e6634dc38650a281dc1864660e98eb44c55
description: You can include JavaScript code in the presentation ZIP file for Life Sciences Customer Engagement. These functions enable dynamic, interactive presentation content that can query data, navigate slides, update records, launch emails, start or stop tracking metrics, and embed surveys in presentation pages. When the JavaScript function is called during presentations, the action is performed in the presentation player.
products:
  - Life Sciences
release: "264"
---
# Presentation Player Functions

You can include JavaScript code in the presentation ZIP file for Life Sciences Customer Engagement. These functions enable dynamic, interactive presentation content that can query data, navigate slides, update records, launch emails, start or stop tracking metrics, and embed surveys in presentation pages. When the JavaScript function is called during presentations, the action is performed in the presentation player.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

These functions support touch-based interaction and navigation and are available only in the Life Sciences Cloud mobile app. They're not supported on the desktop site, which uses standard UI controls for navigation, such as buttons and arrows.

- `defineNoSwipeRegion`
- `destroyNoSwipeRegion`

All other functions listed are available in the Life Sciences Cloud mobile app and on the desktop site.

- **[alert Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_alert.htm&release=264.0.0&type=5)**  
    Opens an alert with the specified message in the presentation player.
- **[createVisit Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_createvisit.htm&release=264.0.0&type=5)**  
    Creates a visit for the selected attendees and returns the result to the specified callback method. Salesforce applies all configured visit validations to the created visit.
- **[defineNoSwipeRegion Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_definenoswipregion.htm&release=264.0.0&type=5)**  
    Defines an area of the screen where the presentation player ignores the swipe gesture. This function enables field users to interact with dynamic content without interrupting the presentation or navigating accidentally.
- **[destroyNoSwipeRegion Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_destroynoswipregion.htm&release=264.0.0&type=5)**  
    Removes the region ID of an area of the screen where the presentation player ignores the swipe gesture.
- **[disableDismiss and enableDismiss Functions](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_player_function_dismiss.htm&release=264.0.0&type=5)**  
    Dismiss functions control how the presentation player is closed and handled when users select the Visit button.
- **[fetchWithParams Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_fetchwithparams.htm&release=264.0.0&type=5)**  
    Queries data that’s not already returned in Mustache variables, and returns results to the specified callback method.
- **[getSurveyFlowJson Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_getsurveyflowjson.htm&release=264.0.0&type=5)**  
    Searches for a survey and returns it in JSON format. Then, the presentation HTML can parse the survey and show it in the presentation player.
- **[goNextPage Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_gonextpage.htm&release=264.0.0&type=5)**  
    Goes to the next page in the presentation. If the current page is the last page in the presentation, nothing happens.
- **[goPreviousPage Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_gopreviouspage.htm&release=264.0.0&type=5)**  
    Goes to the previous page in the presentation. If the current page is the first page in the presentation, nothing happens.
- **[goToSlide Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_gotoslide.htm&release=264.0.0&type=5)**  
    Goes to the specified pages and assets within a presentation.
- **[launchApprovedEmail Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_launchapprovedemail.htm&release=264.0.0&type=5)**  
    Opens the Send Email window with the email template that’s linked to the presentation page, if the presentation page specifies a template. If there’s no email template ID specified on the presentation page, the page isn't linked to a template.
- **[launchEmails Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_launchemails.htm&release=264.0.0&type=5)**  
    Opens the Send Email window with the email templates that are available to the user.
- **[logError Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_logerror.htm&release=264.0.0&type=5)**  
    Logs error messages for any errors that occur within the presentation player. This function enables Salesforce admins to analyze and troubleshoot problems.
- **[saveState Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_savestate.htm&release=264.0.0&type=5)**  
    Saves data about the presentation’s state to the state property in the JSON that’s supplied to the presentation’s Mustache template. Stores the state on the user’s device so that users can resume a presentation and continue where they left off in the same session or a future session.
- **[setSurveyFlowJson Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_setsurveyflowjson.htm&release=264.0.0&type=5)**  
    Saves survey results to the database for the current presentation and visit when a field user saves or submits the related visit.
- **[startTrackingPage Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_starttrackingpage.htm&release=264.0.0&type=5)**  
    Starts tracking presentation metrics in a new presentation click stream entry record for the specified presentation page.
- **[stopTrackingPage Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_stoptrackingpage.htm&release=264.0.0&type=5)**  
    Stops tracking presentation metrics for the current page.
- **[trackInteraction Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_trackinteraction.htm&release=264.0.0&type=5)**  
    Records an in-content interaction event as a presentation click stream entry record. Use this function to capture individual user interactions within HTML presentation content, such as button taps, link clicks, and video plays. Unlike `startTrackingPage`, which tracks time spent on a page, `trackInteraction` captures discrete events within the page.
- **[updateFeedback Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_updatefeedback.htm&release=264.0.0&type=5)**  
    Sets the feedback from the healthcare professional (HCP) to the specified type on related provider visit detailing product message records.
- **[upsert Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_upsert.htm&release=264.0.0&type=5)**  
    Creates and updates records for the specified objects and returns results to the specified callback method.