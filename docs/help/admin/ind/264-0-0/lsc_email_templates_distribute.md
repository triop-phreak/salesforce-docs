---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b5f7b427b5d05c308b8a371dc3d56f6cd6c77ecf38288e6dd381e2f938a28e4
title: Distribute Email Templates to Territories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_templates_distribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_templates_distribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 341e611e65f7ceaa935c5899a69051da30b1c42ad537aebf3471acd21e0daa9d
description: Assign relevant territories to email templates so that only the sales reps for those territories can access the templates.
products:
  - Life Sciences
release: "264"
---
# Distribute Email Templates to Territories

Assign relevant territories to email templates so that only the sales reps for those territories can access the templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85680e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85680e66 ">To distribute email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85680e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you distribute email templates to territories, configure account territories and the territory hierarchy.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important For email templates that were assigned to territories before the Summer '26 release, it's necessary to update territory assignments in one of these ways:

- Unassign all territories from each email template and then reassign them manually.
- Use an Apex script or a batch job to create corresponding territory content template assignment share records for each territory content template assignment.

Then, create an object metadata cache configuration for the territory content template assignment records to sync territory assignments to the Life Sciences Cloud mobile app.

For more information, contact Salesforce Customer Support.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Email**, and then select **Email Templates**.
3. Open a template, and then click **Edit**.
4. Under Territory Search, search for the territory name, or expand the territory alignment tree to find the right territory.
5. To assign the template to individual territories, select the checkboxes.
6. To assign the template to a parent territory and all child territories, double-click the parent checkbox.
    
    If you assign a template to a parent territory all existing and future child territories under the parent territory are also aligned to that template.
7. Save your changes.

#### See Also

- [Get Your Org Ready for the Customer Engagement Managed Package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.")