---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65aa9c80d00c0520633b8bdb77765977c02f528c8f1324053f27ee33be553bdc
title: Google Data Safety for Mobile Publisher Apps for Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_google_data_safety.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_google_data_safety.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 684feb3d2fc2c2d0c3db7ff76b22eab1ae7e9372d1e2ebd78cf2be32df6cba66
description: Before you publish an Experience Cloud mobile app on Google Play, complete the Data Safety questionnaire in the Google Play Console. Use this data-collection reference to inform your answers.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Google Data Safety for Mobile Publisher Apps for Experience Cloud

Before you publish an Experience Cloud mobile app on Google Play, complete the Data Safety questionnaire in the Google Play Console. Use this data-collection reference to inform your answers.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_example.png)

Example

To answer Google Data Safety questions, the Google Play Console admin completes the **Data Safety** questionnaire in the **App Content** section of the Google Play Console. For details about the questionnaire, see [Launching Data safety in Play Console](https://android-developers.googleblog.com/2021/10/launching-data-safety-in-play-console.html) on the Android Developers Blog.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important Use the data in this topic as a reference only, to help determine the answers that you give Google in your Google Play Console account. Your own app customizations can collect additional data. Review your customizations and confirm your answers before you submit the questionnaire.

## Data Collected by Default

Each row shows a Google data type, its description, and whether Salesforce collects that data by default in an Experience Cloud mobile app. For data that Salesforce collects, the table also shows how the data is used, whether it's linked to the user's identity, and whether it's used for tracking.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:30.952380952380953%">
          <col style="width:11.904761904761903%">
          <col style="width:16.666666666666664%">
          <col style="width:11.904761904761903%">
          <col style="width:11.904761904761903%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9394e70">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9394e73">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9394e76">Collected by Default by Salesforce?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9394e79">How the Data Is Used</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9394e82">Linked to the User's Identity?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9394e86">Used for Tracking?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="6" style="vertical-align:top;" headers="d9394e70 d9394e73 d9394e76 d9394e79 d9394e82 d9394e86 "><strong>Location</strong></td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Approximate location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">User or device physical location to an area greater than or equal to 3 square
              kilometers, such as the city a user is in.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Precise location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">User or device physical location within an area less than 3 square
              kilometers.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="6" style="vertical-align:top;" headers="d9394e70 d9394e73 d9394e76 d9394e79 d9394e82 d9394e86 "><strong>Personal Information</strong></td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">How a user refers to themselves, such as their first or last name, or
              nickname.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Email address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">A user's email address.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Personal identifiers</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Identifiers that relate to an identifiable person, such as an account ID,
              account number, or account name.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">Yes</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">The Salesforce user ID is collected for analytics and app
              functionality.</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">No</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">A user's address, such as a mailing or home address.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Phone number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">A user's phone number.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Race and ethnicity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Information about a user's race or ethnicity.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Political or religious beliefs</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Information about a user's political or religious beliefs.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Sexual orientation or gender identity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Information about a user's sexual orientation or gender identity.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Other personal info</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Any other personal information, such as date of birth or veteran
              status.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="6" style="vertical-align:top;" headers="d9394e70 d9394e73 d9394e76 d9394e79 d9394e82 d9394e86 "><strong>Financial Info</strong></td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Credit card, debit card, or bank account number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Information about a user's financial accounts, such as a credit card
              number.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Purchase history</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Information about purchases or transactions a user has made.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Credit info</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Information about a user's credit, such as their credit history or credit
              score.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Other financial info</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Any other financial information.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="6" style="vertical-align:top;" headers="d9394e70 d9394e73 d9394e76 d9394e79 d9394e82 d9394e86 "><strong>Health and Fitness</strong></td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Health information</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Information about a user's health, such as medical records or symptoms.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Fitness information</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Information about a user's fitness, such as exercise or other physical
              activity.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="6" style="vertical-align:top;" headers="d9394e70 d9394e73 d9394e76 d9394e79 d9394e82 d9394e86 "><strong>Messages</strong></td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Emails</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">A user's emails, including the email subject line, sender, recipients, and
              content.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">SMS or MMS messages</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">A user's text messages, including the sender, recipients, and content.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Other in-app messages</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Any other types of messages, such as instant messages or chat content.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="6" style="vertical-align:top;" headers="d9394e70 d9394e73 d9394e76 d9394e79 d9394e82 d9394e86 "><strong>Photos or Videos</strong></td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Photos</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">A user's photos.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Videos</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">A user's videos.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="6" style="vertical-align:top;" headers="d9394e70 d9394e73 d9394e76 d9394e79 d9394e82 d9394e86 "><strong>Audio Files</strong></td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Voice or sound recordings</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">A user's voice, such as a voicemail or a sound recording.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Music files</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">A user's music files.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Other audio files</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Any other user-created or user-provided audio files.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="6" style="vertical-align:top;" headers="d9394e70 d9394e73 d9394e76 d9394e79 d9394e82 d9394e86 "><strong>Files and Docs</strong></td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Files and docs</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">A user's files or documents, or information about them, such as file
              names.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="6" style="vertical-align:top;" headers="d9394e70 d9394e73 d9394e76 d9394e79 d9394e82 d9394e86 "><strong>Calendar</strong></td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Calendar events</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Information from a user's calendar, such as events, event notes, and
              attendees.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="6" style="vertical-align:top;" headers="d9394e70 d9394e73 d9394e76 d9394e79 d9394e82 d9394e86 "><strong>Contacts</strong></td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Contacts</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Information about the user's contacts, such as contact names, message history,
              and social graph information like usernames, contact recency, contact frequency,
              interaction duration, and call history.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="6" style="vertical-align:top;" headers="d9394e70 d9394e73 d9394e76 d9394e79 d9394e82 d9394e86 "><strong>App Activity</strong></td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Page views and taps in app</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Information about how a user interacts with your app, such as the number of
              page views or the screen coordinates of taps.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">Yes</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">Used for analytics and app functionality.</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">No</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">In-app search history</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Information about what a user has searched for in your app.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Installed apps</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Information about the apps installed on a user's device.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Other user-generated content</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Any other user-generated content not listed here, such as user bios or
              notes.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Other actions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Any other user activity or actions in app not listed here, such as gameplay
              and likes.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">Yes</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">Used for analytics and app functionality.</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">No</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">No</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="6" style="vertical-align:top;" headers="d9394e70 d9394e73 d9394e76 d9394e79 d9394e82 d9394e86 "><strong>Web Browsing</strong></td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Web browsing history</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Information about the websites a user has visited.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">No</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">&nbsp;</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">&nbsp;</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="6" style="vertical-align:top;" headers="d9394e70 d9394e73 d9394e76 d9394e79 d9394e82 d9394e86 "><strong>App Info and Performance</strong></td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Crash logs</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Crash log data from your app, such as the number of times your app has crashed,
              stack traces, or other information directly related to a crash.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">Yes</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">Used for analytics and app functionality.</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">No</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Diagnostics</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Information about the performance of your app, such as battery life, loading
              time, latency, framerate, or other technical diagnostics.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">Yes</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">Used for analytics and app functionality.</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">No</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Other app performance data</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Any other app performance data not listed here.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">Yes</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">Used for analytics and app functionality.</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">No</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">No</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="6" style="vertical-align:top;" headers="d9394e70 d9394e73 d9394e76 d9394e79 d9394e82 d9394e86 "><strong>Device or Other Identifiers</strong></td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e70 ">Device or other identifiers</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e73 ">Identifiers that relate to an individual device, browser, or app, such as an
              IMEI number, MAC address, Widevine Device ID, Firebase installation ID, or
              advertising identifier.</td>

            <td data-label="Collected by Default by Salesforce?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e76 ">Yes</td>

            <td data-label="How the Data Is Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e79 ">Used for analytics and app functionality.</td>

            <td data-label="Linked to the User's Identity?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e82 ">No</td>

            <td data-label="Used for Tracking?" class="slds-cell-wrap" style="vertical-align:top;" headers="d9394e86 ">No</td>

          </tr>
        </tbody>
      </table>

## Security and Data Handling Practices

In addition to the data types, the Data Safety questionnaire asks about your security and data handling practices. The following practices apply to Experience Cloud mobile apps by default.

 
| Practice | Description |
| --- | --- |
| Deletion of data | Users can request deletion of their data. |
| Encryption of data | Data collected is encrypted in transit. |
| MASA framework certified | Mobile Application Security Assessment (MASA) certification isn't included by default. |