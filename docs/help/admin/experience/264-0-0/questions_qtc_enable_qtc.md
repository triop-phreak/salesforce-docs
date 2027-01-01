---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffcf7f7d54602469494000053e9dc4396ffbaea0b3c481d9b5631f1ebf1769d5
title: Enable Question-to-Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/questions_qtc_enable_qtc.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.questions_qtc_enable_qtc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c336e27c27043fb561f2a457e29bd474f6b3ed9b522ec1adc90d60f084aef143
description: Enable Question-to-Case in your Experience Cloud sites, Salesforce org, or both.
products:
  - Experiences
release: "264"
---
# Enable Question-to-Case

Enable Question-to-Case in your Experience Cloud sites, Salesforce org, or both.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66821e98">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66821e98 ">To enable Question-to-Case:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66821e98 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

1. From Setup, enter Support Settings in the Quick Find box, then select **Support Settings**.
2. To enable Question-to-Case in Aura and Salesforce Tabs + Visualforce sites where you have enabled Chatter Questions, select **Enable Question-to-Case in Experience Cloud Sites**.
3. To enable Question-to-Case in your Salesforce org, select **Enable Question-to-Case in Salesforce**.
4. Click **Save**.

- Question-to-Case isn't available in sites using Lightning Web Runtime (LWR) or Help Center templates.
- Case assignment rules aren’t supported in Question-to-Case. By default, cases created from questions are assigned to the moderator who escalates the question. You can write a workflow rule that automatically adds cases that were created from questions to a queue so agents can claim them.

## Add the Question from Chatter Field to the Case Detail View

When a case is created from a question in Chatter, the Question from Chatter field on case detail pages displays a link to the original question. This field helps agents quickly navigate to the feed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66821e232">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66821e232 ">To set field-level security:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66821e232 ">
                  <p>Manage Profiles and Permission Sets</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Customize Application</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66821e232 ">To customize page layouts</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66821e232 ">Customize Application</td>

              </tr>
            </tbody>
          </table>

First, use field-level security to specify which users can see the Question from Chatter field on case detail pages.

1. From the object management settings for cases, go to Fields.
2. Click **Question from Chatter**.
3. Click **Set Field-Level Security**.
4. Select **Visible** for any profile that you want to be able to use Question-to-Case.
5. Click **Save**.

After you make the field visible to users, you can choose to add it to the Case Details view.

1. From the object management settings for cases, go to Page Layouts.
2. Click **Edit** next to the page layout that you want to customize.
3. Drag the Question from Chatter field from the Fields section of the page layout editor palette to the Case Information section of the page.
4. Click **Save**.
5. Click **Page Layout Assignment** to confirm that the user profiles, which need Question-to-Case are assigned to the page layout that you customized. In addition, assign internal users who need access to the Question from Chatter field on cases to that page layout.

#### See Also

- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&type=5&language=en_US)

## Add the Escalate to Case Action to the Feed Item Layout and Confirm Access

Give moderators the ability to create cases from questions by adding the Escalate to Case action to Chatter Questions pages. This action is created automatically when Question-to-Case is enabled in your organization. Make sure that the profiles that need Question-to-Case have access to the record type associated with the Escalate to Case action.

1. From Setup, enter Feed Item in the Quick Find box, then select **Feed Item Layouts**.
2. Click **Edit** next to Feed Item Layout.
3. Drag the Escalate to Case action from the Quick Actions category in the palette to the Quick Actions in the Salesforce Classic Publisher section.
4. Click **Save**.
5. Click **Page Layout Assignments** to confirm that the user profiles that need Question-to-Case are assigned to the Feed Item Layout.

Check which record type is assigned to the profiles that need access to the Escalate to Case action.

1. From Setup, enter Profiles in the Quick Find box, then select **Profiles**.
2. Click the name of a profile.
3. In the Record Type Settings section, make a note of which case record types the profile uses.
4. In the Permissions section, make sure that the user profile has either the **Moderate Chatter** or **Moderate Experiences Feeds** permission enabled.

Then, check which record type the Escalate to Case action uses, and change it if necessary.

1. From Setup, enter Actions in the Quick Find box, then select **Feed Item Actions**.
2. Click **Edit** next to the Escalate to Case action.
3. Confirm that the Record Type field shows a record type that’s assigned to the profiles that need access to this action. If it doesn’t, select an appropriate record type from the drop-down list.
4. Click **Save**.

## Create a Case from a Question in Chatter

If a question in Chatter hasn’t been resolved, moderators can create a case from the question. Question-to-Case must be enabled in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66821e524">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66821e524 ">To create a case from a question in Salesforce:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66821e524 ">
                  <p>Moderate Chatter OR Modify All Data</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Create on cases</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66821e524 ">To create a case from a question in an Experience Cloud site:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66821e524 ">
                  <p>Moderate Chatter OR Modify All Data OR Moderate Experiences Feeds</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Create
                    on cases</p>
                </td>

              </tr>
            </tbody>
          </table>

1. Navigate to the question in the feed.
2. Select **Escalate to Case** in the action dropdown menu.
    
    ![Escalate Action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/qtc_escalate_action.png)
    
    A window appears that’s pre-populated with the case subject, contact, and description. Unless Question-to-Case has a queue associated with it, the case is automatically assigned to you.
3. If needed, edit the case details.
4. Create the case.

After a case is created from a Chatter question, the customer who asked the question receives an email notifying them that a case was created from their question. The email provides the case number and a link to the case.

Agents can respond to the question directly from the case feed using the action in the publisher. Agents choose who can view the response by selecting either “Customer Only” or “Everyone”. They can also navigate to the original question from the case’s detail page by clicking the link in the Question from Chatter field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note You can also create a flow to automatically create a case from unresolved questions. Flows related to Question-to-Case act on the Feed Item object and evaluate whether question posts meet your escalation criteria. You can create flow variables based on several Feed Item fields, including:

- BestCommentId: The ID of the comment that was selected as the best answer. If no comment has been selected as the best answer, this field is null.
- CommentCount: The number of comments on a question.
- LikeCount: The number of likes on a question.

Other things to consider:

- Each flow variable’s data type must match the feed item field’s data type. CommentCount and LikeCount are number fields, while BestCommentId is a text field.
- The creation of a feed item can trigger a flow, but updates to feed items (such as likes and comments) can’t. Depending on your use case, you might need to specify how much time must pass before a related flow runs.