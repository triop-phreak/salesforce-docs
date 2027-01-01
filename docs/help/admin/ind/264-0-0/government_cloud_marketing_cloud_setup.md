---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b8570c6758ddda764d954e9269e3593df2174fbd2b9bf73cc04eaa23d067903
title: Set Up Marketing Cloud in Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_marketing_cloud_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_marketing_cloud_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae5925036748137e768311840686e844aacd3788dc906ed7124379c99adbd915
description: Learn the essential steps and considerations for setting up Marketing Cloud in Salesforce Government Cloud Plus.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Set Up Marketing Cloud in Government Cloud

Learn the essential steps and considerations for setting up Marketing Cloud in Salesforce Government Cloud Plus.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Marketing Cloud Growth</strong> and <strong>Marketing Cloud Advanced</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4870e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4870e68 ">To change Digital Experience settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4870e68 ">Marketing admin</td>

          </tr>
        </tbody>
      </table>

Enable Marketing Cloud. See [Getting Started with Marketing Cloud Setup](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_overview.htm&type=5&language=en_US).

Follow the steps to enable content delivery networks (CDN) in Marketing Cloud.

1. From Setup, in the Quick Find box, enter Digital Experiences and select **Settings**.
2. In the Experience Management Settings section, select **Serve CMS content through a default domain using a Content Delivery Network.**
3. Save your changes.

#### See Also

- [Content Delivery Networks for Government Cloud](https://help.salesforce.com/s/articleView?id=ind.government_cloud_content_delivery_networks.htm&release=264.0.0&type=5 "Get fast and reliable access to Salesforce Government Cloud resources with a content delivery network (CDN), ‌a system of distributed servers. CDNs deliver web content and digital resources based on users' geographic locations.")
- [Use a Third-Party Service or CDN to Serve Your Custom Domain](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt_external_host.htm&type=5&language=en_US)