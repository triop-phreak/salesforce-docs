---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5b1b81c0214c0d97a585847952e22e94836d10c5af1b7430f54ec89029953c0
title: Set Up Interest Tags for Sites and Investigators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_setup_interest_tagging.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_setup_interest_tagging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d769e26d72194a9fe4e223fbabeb280d488a5d0cf27cb4fe20c7c00896b67e10
description: With interest tags, your users can categorize sites and investigators. They can organize interest tags into up to three levels of categories. Study managers can also use the tags to identify a site or an investigator for conducting a specific research study in the future.
products:
  - Life Sciences
release: "264"
---
# Set Up Interest Tags for Sites and Investigators

With interest tags, your users can categorize sites and investigators. They can organize interest tags into up to three levels of categories. Study managers can also use the tags to identify a site or an investigator for conducting a specific research study in the future.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d195176e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195176e55 ">To set up interest tags:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195176e55 ">Study Manager for Site Management</td>
          </tr>
        </tbody>
      </table>

To use the interest tagging feature for sites and investigators, enable tags for the Healthcare Facility and Healthcare Provider objects.

1. In the Site Management guided setup, go to Interest Tagging.
2. To enable topics for the objects, click **Go to Setup** next to Enable Topics for Objects.
3. To enable interest tags for the sites, click **Go to Setup** next to Enable Interest Tags.
4. In the Topics for Objects setup page, enable topics for the Healthcare Facility and Healthcare Provider objects.
5. To create tag categories for the sites, click **Create Tag Categories** next to Create Tag Categories.
6. Create the interest tags, and then click **Mark Complete**.
7. Add the interest tag component to the research study page, and then click **Mark Complete**.

#### See Also

- [_Salesforce Help_: Enable Topics for Objects to Use with Interest Tags](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_topics_for_objects.htm&language=en_US)
- [_Salesforce Help_: Enable Interest Tags](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_interest_tags.htm&language=en_US)
- [_Salesforce Help_: Create Tag Categories](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_tag_categories.htm&language=en_US)
- [_Salesforce Help_: Add the Interest Tags Component to Record Pages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_interest_tag_component.htm&language=en_US)