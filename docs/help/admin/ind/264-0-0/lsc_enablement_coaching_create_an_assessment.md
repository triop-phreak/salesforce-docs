---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5271b4815196152817637cb0a5f9352077dd8547d5792efc6c2dbf0c117b21ca
title: Create an Enablement Coaching Assessment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_enablement_coaching_create_an_assessment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_create_an_assessment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24a4a1fad66d5f1f930d6b79a9e58601dc8a40219c5ce68582b6263297f9c864
description: Create a reusable, score-based assessment with Discovery Framework and OmniStudio. Activate the assessment questions, OmniScript, and Assessment Definition before coaches can create events.
products:
  - Life Sciences
release: "264"
---
# Create an Enablement Coaching Assessment

Create a reusable, score-based assessment with Discovery Framework and OmniStudio. Activate the assessment questions, OmniScript, and Assessment Definition before coaches can create events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Create and Activate Score Questions

Create score questions and answer choices for coach and coachee evaluations.

1. From the App Launcher, find and select **Assessment Questions**.
2. Click **New**.
3. Enter a name.
4. Enter a developer name.
5. For Data Type, select **Score**.
6. Select a category.
7. Enter the question text.
8. Select **Active**.
9. Add the choice scoring options.
    - Enter a value and assign a positive integer or decimal score.
10. Save your changes.

## Create an Assessment Form

Build and activate an OmniScript form that organizes the assessment questions used in Enablement Coaching.

1. From the App Launcher, find and select **Assessment Questions**.
2. Click **Select Questions**.
3. For Usage Type, select **Life Sciences Customer Engagement**.
4. In the OmniScript Details section, enter the name of the assessment.
5. Select a language.
6. For **Type**, select the exact value mapped for Enablement Coaching at the org level.
7. Select a sub type.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Make sure that the Type, Sub Type, and Language combination is unique to the Omniscript. Otherwise, the Omniscript build fails.
8. In the New OmniScript section, edit the name of the untitled Step. Add more steps if required.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Steps correspond to the pages in the form. You can group multiple questions in a single step. You can also create multiple steps in a single form. However, to view all questions on one page, don't use steps.
9. Search for and select an assessment question set to see all the related questions.
10. From the search results, select the questions and drag them to the step.
11. Arrange the questions in required order.
12. Click **Build OmniScript**.
13. Preview the OmniScript and activate it.

## Create the Assessment Definition and Share it with the Coach

Create an assessment definition from the activated OmniScript and give the coach access to it.

1. From the App Launcher, find and select **Assessment Definitions**.
2. Click **New**.
3. For Omni Process, select an activated OmniScript associated with Enablement Coaching.
4. Save your changes.
5. On the newly created Assessment Definition page, from the Quick Actions menu, select **Sharing**.
6. Search for and select the coach user.
7. Select the Assessment Definition Access Level.
8. Save your changes.