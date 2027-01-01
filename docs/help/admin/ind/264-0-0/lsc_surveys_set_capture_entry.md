---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76f61c228627acf6bf04b752eff62ac76753732eec8eefdb70b6c1337b6c48c1
title: Survey Capture Entry Points
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_surveys_set_capture_entry.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_set_capture_entry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac1f1b9127dd655569426bd97748367766cdcc9f10fbd6f123f7f200477c74db
description: Set up survey entry points based on how users interact with accounts, visits, or other records. With entry points, users can start a survey without leaving their current task.
products:
  - Life Sciences
release: "264"
---
# Survey Capture Entry Points

Set up survey entry points based on how users interact with accounts, visits, or other records. With entry points, users can start a survey without leaving their current task.

Integrate surveys directly into your users' workflows by showing them where they're most needed. You can create survey entry points by adding:

- The Survey List View component to a record page.
- A quick action to a record, such as an account list, a visit engagement page, or an account profile.

## Add a Survey Component to a Record Page

Add a Lightning component to an account, account plan, or visit page so that users can submit a survey directly from the record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d133693e105">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133693e105 ">To configure Survey features and objects:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133693e105 ">Life Sciences Commercial Admin</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133693e105 ">To add a Lightning component:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133693e105 ">Customize Application</td>

              </tr>
            </tbody>
          </table>

1. Open the record page where you want to add the component.
2. From Settings, select **Edit Page**.
3. In the Components pane, drag the survey component to a location on the page canvas.
    - If you’re adding the component to an Account or Account Plan page, search for SurveyListView.
    - If you’re adding the component to a Visit page, search for VisitSurveyListView.
4. If you added the SurveyListView component, click the component to configure the properties.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note
    
    The **Let users retake a survey after submitting responses** and **Pre-fill responses from previous survey submission** options are available only for the SurveyListView component on Account and Account Plan pages. These options aren't available for the VisitSurveyListView component because survey retakes aren't applicable for visits.
    
    The **Pre-fill responses from previous survey submission** option appears in the SurveyListView configuration for both Account and Account Plan pages, but pre-filling applies only to surveys on Account pages. It doesn't apply to surveys launched from Account Plan pages. Pre-filling is also supported only in the Life Sciences Cloud mobile app, not on the web.
5. Save your changes, and then click **Activation** and follow the prompts.

#### See Also

- [Respond to Surveys](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_respond_surveys.htm&language=en_US)

## Add a Survey Quick Action

To keep users focused, add a quick action to access a survey directly from an account list, account profile, Intelligent Content search, or a visit engagement page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d133693e274">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133693e274 ">To configure Survey features and objects:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133693e274 ">Life Sciences Commercial Admin</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133693e274 ">To add quick actions:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133693e274 ">Life Sciences Commercial Admin permission set AND Customize Application</td>

              </tr>
            </tbody>
          </table>

### Add a Survey Quick Action to an Account List

1. From the App Launcher, find and select **Admin Console**.
2. Click **Quick and Custom Action Administration**.
3. On the navigation panel, click **Quick Actions**.
4. [Create a quick action](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_setup.htm&release=264.0.0&type=5 "Set up Quick Actions in the Admin Console to control which actions appear for specific users and locations in the Life Sciences Cloud mobile app.") with Search as the location, and Survey as the action.

### Add a Survey Quick Action to Intelligent Content Search

Mobile device users can start a survey directly from the Intelligent Content search results.

1. From the App Launcher, find and select **Admin Console**.
2. Click **Quick and Custom Action Administration**.
3. On the navigation panel, click **Quick Actions**.
4. [Create a quick action](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_setup.htm&release=264.0.0&type=5 "Set up Quick Actions in the Admin Console to control which actions appear for specific users and locations in the Life Sciences Cloud mobile app.") with Intelligent Content as the location, and Survey as the action.

You can also configure presentation settings so that users can retake a completed survey or prepopulate and update the last survey response in the presentation player. See [Configure Presentation Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_settings.htm&release=264.0.0&type=5 "Presentation settings help to manage how your field users can find, share, and work with presentations in the content library and the presentation player. Manage data tracking, feedback capture, search settings, sharing settings, and so on. For granular control, apply settings for the entire org, for certain profiles, or for specific users.").

### Add a Survey Quick Action to HCP Account Profile and Related Visit Engagement Pages

When you add the survey quick action to the Person Account page, users can start a survey from the HCP account profile. If the primary account of a visit is an HCP account, the quick action is available on the Visit Engagement page.

1. From Setup, open Object Manager and select **Person Account**.
2. Select **Page Layouts**, and open the layout that you want to modify.
3. In the Mobile & Lightning Actions section, drag the Survey Quick Action to the Salesforce Mobile and Lightning Experience Actions section.
4. Save the page layout.

### Add Survey Quick Actions to HCO Account Profile and Related Visit Engagement Pages

Add the survey quick action to the Account page layout so users can start surveys from the HCO account profile. When the primary account of a visit is an HCO account, the survey quick action also becomes available on the Visit engagement page.

1. Go to **Setup**.
2. Open **Object Manager**, and select **Account**.
3. Select **Page Layouts**, and open the layout you want to modify.
4. In the **Mobile & Lightning Actions** section, locate **Survey Quick Action**.
5. Drag the action to the **Salesforce Mobile and Lightning Experience Actions** section.
6. Save the page layout.

### Generate Mobile Metadata Cache

To make the survey quick action available in the Life Sciences Cloud for Customer Engagement mobile app, generate the mobile metadata cache. See [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.").