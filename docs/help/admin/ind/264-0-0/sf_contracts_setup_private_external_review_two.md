---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da5b96a36ef05dab8602d9b718d198327155c17cf2e7a0d72a11c04ac63e4c97
title: Create a Digital Experience Site for Private Online External Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_setup_private_external_review_two.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_private_external_review_two.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea54ca7469979f208099c8aa2506403d0ff1a56ae272f3c6174ebcccf2835c6e
description: Set up a Digital Experience site for your private external review, customize its layout, and then publish it.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Digital Experience Site for Private Online External Review

Set up a Digital Experience site for your private external review, customize its layout, and then publish it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8453e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8453e71 ">To create and configure a Digital Experience site</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8453e71 ">CLM Admin User</td>

          </tr>
        </tbody>
      </table>

1. Create a Digital Experience site for private external review.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select it.
    2. Click **All Sites**, and then **New**.
    3. Click **Help Center** template, and then click **Get Started**.
    4. In the **Name** field, enter a name for the Digital Experience site.
        
        For example, External Private Review.
    5. In the optional part of the **URL** field, enter the name of your newly created Digital Experience site without spaces.
    6. Click **Next**.
    7. Retain all options as is, and on the last page of the Set Up Help Center wizard, click **Finish** to complete the setup.
2. Remove the default page layout theme from the site you created.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
    2. For the Digital Experience Site you created, click **Builder**.
    3. Click **Home**, and then select **External Review**.
    4. Click **Settings**, and then **Theme**.
    5. On the Configure tab, and delete the **Home** theme.
    6. Next to Default theme, click **Theme Layout Starter (Edit Properties)**.
    7. Clear the **Show header** checkbox.
    8. Next to ServiceNotAvailable theme, click **Theme Layout Starter (Edit Properties)**.
    9. Clear the **Show header** and **Show hero** checkboxes.
    10. To view the preview of the submit and complete review, click **Preview**.
    11. Click **Back to Builder**.
    12. Click **Publish**.
    13. Enter publication description, and then click **Publish**.
    14. Click **Got it**.
3. Click **Settings**, and then **General**.
4. Make a note of the name of the site from the **Site Title**.
    
    The link for the site is created under Published Status.
5. Add profiles of users who can ‌create contracts.
    1. Go to My Workspaces, and then click **Administration**.
    2. Click **Members**.
    3. From the list of Available Profiles, select **Standard User** and move it to the Selected Profiles list.
    4. Save your changes.

[Create a Private External Review Setting](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_private_external_review_three.htm&release=264.0.0&type=5 "Use the Digital Experience site name to create a private external review setting in the contract type config.")