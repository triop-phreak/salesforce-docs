---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ae883bd43ac9a831da10465391433195dbfe925c87b5bd0bf5b18046d46eed3
title: Request to Change Your Enablement Site's Subdomain Name
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_subdomain_change.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_subdomain_change.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91d5e7bd7a2b17f5ecd74db6092646d638e5557afb6d19f206fe111ef2428d22
description: If you want to change your enablement site’s subdomain name after it was first created, you can submit a Salesforce Customer Support case.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Request to Change Your Enablement Site's Subdomain Name

If you want to change your enablement site’s subdomain name after it was first created, you can submit a Salesforce Customer Support case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19986e63">User Roles and
              Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d19986e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19986e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d19986e63 ">This topic supports these enablement site roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19986e63 ">Salesforce Admins</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d19986e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19986e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d19986e63 ">To create a subdomain and initial content collection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19986e63 ">Manage Site Settings</td>

          </tr>
        </tbody>
      </table>

1. Access the Salesforce Customer Support page.
    1. Log in to the Trailblazer Community.
    2. From the Community tab, select **Salesforce Help**.
    3. From [Salesforce Help](https://help.salesforce.com/home), click the **Contact Support** tab.
2. Create a case.
    1. On the Salesforce Customer Support page, click **Create a Case**.
    2. Select **Product or Technical Support**.
    3. For Product, select **Other Salesforce**.
    4. For Topic, select **myTrailhead**, and then click **Next**.
    5. Enter your org ID, and then select **Production** for Instance Type.
    6. In the Details section, include this information.
        
        - Specify that you want to request to change your enablement site’s subdomain name.
        - Include the current subdomain name and the new name that you want to use.
    7. Complete the remaining fields, and then click **Create Case**.
3. After your case is resolved, publish a release on your enablement site to establish the relationship between your new subdomain name and your existing content collections.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
    
    Note Changing the subdomain name doesn’t affect your existing content collection records, but your enablement site doesn’t automatically propagate the new subdomain name to your content.
    
    1. Log in to your enablement site at its new login URL. For example, if you changed your subdomain name from purealoe to acme, log in at https://acme.my.trailhead.com instead of https://purealoe.my.trailhead.com.
    2. In Trailmaker Release, create a release record.
    3. In Trailmaker Content, add content to the release. Even a minor content change is fine.
    4. In Trailmaker Release, validate and publish the release.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)

Note Because of caching, it can take some time before the new subdomain name propagates to your site URLs, including your login URL and links to your published content.

#### See Also

- [Set Up Your Enablement Site's Subdomain and First Content Collection](https://help.salesforce.com/s/articleView?id=sales.mth_set_up_your_mth_subdomain_and_namespace.htm&release=264.0.0&type=5 "Your subdomain is used in the URL where learners access your published trails and modules and where your authorized users log in to the Trailmaker apps. A subdomain name is an extension of your company’s brand. When you create your subdomain, you also create your company’s first content collection—a batch of content that you want to make available to certain learners. Later, you can create more content collections in Salesforce.")
- [Add Content to a Release from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_add_content_to_release_from_tm_content.htm&release=264.0.0&type=5 "After you create your module and quizzes and assign all the necessary metadata, add the content to a release.")
- [Manage Releases with the Trailmaker Release App](https://help.salesforce.com/s/articleView?id=sales.mth_use_trailmaker_to_manage_releases.htm&release=264.0.0&type=5 "Prepare, preview, and publish new or changed content for your enablement site with the Trailmaker Release app. You can also update, archive, and restore content.")