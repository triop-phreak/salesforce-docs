---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecc48e308f7baf42b106c05ac664943d8326eae4b64311ad2ad34de813d22a56
title: Assign Application Reviews
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_assign_application_reviews.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_application_reviews.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af931d75c1e90e9594b2be38032f37fef4faa92d9914d5d706048de342712d9d
description: Assign Individual Application records to reviewers so that they can score applications.
products:
  - Education
release: "264"
---
# Assign Application Reviews

Assign Individual Application records to reviewers so that they can score applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43823e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43823e74 ">To assign application reviews to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43823e74 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

The Create and Assign Application Reviews flow assigns ownership of application review records to a queue. See [Automate the Application Review Process](https://help.salesforce.com/s/articleView?id=sfdo.ec_automate_the_application_review_process.htm&release=264.0.0&type=5 "Use flows to automatically move an individual application through the review process.").

1. From the App Launcher, find and select **Application Reviews**.
2. Open the list view with the same name as the queue that you previously created.
    
    See [Prerequisites for Scoring Applications](https://help.salesforce.com/s/articleView?id=sfdo.ec_prerequisites_for_scoring_applications.htm&release=264.0.0&type=5 "To prepare your Salesforce org for scoring applications, enable Discovery Framework, create a queue, and update the page layout for individual applications.").
3. Transfer ownership of application review records from the queue to reviewer users.
    
    See [Change a Record's Owner](https://help.salesforce.com/s/articleView?id=xcloud.account_owner.htm&language=en_US) and [Mass Transfer Records](https://help.salesforce.com/s/articleView?id=platform.admin_transfer.htm&language=en_US).