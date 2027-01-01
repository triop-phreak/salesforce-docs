---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e86aa43c403b9579813b6d622bb1a0fb2eefffdb220d60e887acfabe889bda2
title: Learner Watchlist for Advisors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_learner_watchlist_for_advisors.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_learner_watchlist_for_advisors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49033c78999f3351ef0aebecb89a99404aa295f74246ca6446d90d95d0e32923
description: Add learners who need extra support to a watchlist in Education Cloud so you can track them in one place and prioritize follow-up. Escalate learners who need expedited help, and identify watchlisted learners by the On Watchlist tag on their profiles.
products:
  - Education
release: "264"
---
# Learner Watchlist for Advisors

Add learners who need extra support to a watchlist in Education Cloud so you can track them in one place and prioritize follow-up. Escalate learners who need expedited help, and identify watchlisted learners by the On Watchlist tag on their profiles.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

## What Happens When You Put a Learner on the Watchlist?

As an advisor, you can add a learner to the watchlist from their case record page. You can also add multiple learners to the watchlist at a time from the academic term enrollments list view page, or the cases list view page. The Watchlisted Learner object represents details of a learner’s addition to the watchlist. A watchlisted learner record is related to the advising case record type. You can escalate the record to indicate the priority or the need for expedited support. When you add learners to the watchlist, a Salesforce Chatter post is created that provides details, including the names of the learners that you can’t add. Also, learners on the watchlist have the “On Watchlist” tag on their profiles so advisors can identify them. The tag is visible only to the advisor who creates the specific watchlisted learner record.

## View Learners on the Watchlist

To view learners on the watchlist, from the App Launcher, find and select **Watchlisted Learners**. To remove a learner from the watchlist, edit the watchlisted learner record to provide the preferred end date. View the watchlisted learner records as a related list on the learner’s case record page for the Student Success app.

## Set Up Watchlist

Turn on Program and Benefit Management, configure case record types, and define the necessary picklist values to use Watchlist in Education Cloud.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To set up Watchlist: | Education Cloud Full Access |

1. Turn on Program and Benefit Management. See [Set Up Common Features That Extend Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_common_features.htm&release=264.0.0&type=5 "Turn on features that support the capabilities your institution needs to streamline workflows, personalize engagement, and drive better outcomes.").
2. Configure case record types for Student Success. See [Set Up the Student Success App](https://help.salesforce.com/s/articleview?id=sfdo.ec_set_up_the_student_success_app.htm&type=5).
3. Define picklist values for the Category, Status, and Reason fields on the Watchlisted Learner object as necessary. See [Add Picklist Values](https://help.salesforce.com/s/articleview?id=platform.fields_picklist_add_values.htm&type=5).

SEE ALSO:

- [WatchlistedLearner in Education Cloud Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.edu_cloud_dev_guide.meta/edu_cloud_dev_guide/sforce_api_objects_watchlistedlearner.htm)

## Add Learners to the Watchlist

Add learners to the watchlist to monitor them for timely intervention and enhanced support. You can also add an individual learner to the watchlist from the associated case record page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To add learners to the watchlist: | Education Cloud Full Access |

1. From the App Launcher, find and select **Academic Term Enrollments**.
    
    You can also add learners to the watchlist from the list view page or the record page for the Case object.
2. Filter as necessary, and select the records related to the learners that you want to add to the watchlist, and then click **Add to Watchlist**.
3. Enter the start date and the case record type.
4. If necessary, click **Escalate** to indicate priority or the need for urgent monitoring and support.
5. If necessary, provide the program, status, and reason for the watchlisted learner record.
6. Save your changes.
    
    The system creates a watchlisted learner record for each learner that’s available as a related list to the learner’s case. The system also creates a Salesforce Chatter post, and includes the names of the learners it couldn’t add to the watchlist.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note

- You can add only the learners with active cases to the watchlist.
- If you select multiple cases related to a learner, only the oldest case is related to the watchlisted learner record.
- If you provide a program, the related program enrollment record is related to the watchlisted learner record.
- If you select multiple records, they must relate to the same case record type to create the watchlisted learner records.
- You can select up to 200 records at a time.