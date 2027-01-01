---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe0642e4c6cde45ef88420b2fb4013b9b37c626cc238a76436fac5ba21a85e80
title: Mobile App Configuration for Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_dbschema_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_dbschema_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2024f98e6c0ab8485f638d2cd9eff09a7b5006ff58f895e3d12b9b002bf92621
description: Set up object metadata cache configurations for the supported Life Sciences email objects. Generate a metadata cache to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access. This configuration defines how the mobile app fetches and stores the necessary metadata when a network connection is unavailable.
products:
  - Life Sciences
release: "264"
---
# Mobile App Configuration for Emails

Set up object metadata cache configurations for the supported Life Sciences email objects. Generate a metadata cache to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access. This configuration defines how the mobile app fetches and stores the necessary metadata when a network connection is unavailable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d240192e64">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e64 ">To set up Life Sciences Customer Engagement data:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e64 ">Life Sciences Commercial Admin permission set</td>

        </tr>
      </tbody>
    </table>

You set up object metadata cache configurations from the Mobile tile in the Admin Console. To enable offline access for the objects that support emails in the Life Sciences Cloud mobile app, create these object metadata cache configurations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d240192e102">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d240192e105">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d240192e108">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e102 ">ContentDocument</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e105 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e108 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e102 ">ContentDocumentLink</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e105 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e108 ">Set the attachment download method to Background.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e102 ">ContentVersion</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e105 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e108 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e102 ">DataUsePurpose</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e105 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e108 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e102 ">LifeSciEmailTemplate</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e105 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e108 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e102 ">LifeSciEmailTmplFragment</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e105 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e108 ">Set the attachment download method to Cache.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e102 ">LifeSciEmailTmplRelaFrgmt</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e105 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e108 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e102 ">LifeSciEmailTmplSnapshot</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e105 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e108 ">Set the attachment download method to Cache.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e102 ">LifeScienceEmailFragment</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e105 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e108 ">
              <p>In the SOQL Filter Condition field, include this
                filter.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>CreatedDate = TOMORROW</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e102 ">LifeScienceEmail</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e105 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e108 ">Set the attachment download method to Cache.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e102 ">LifeSciMarketableProduct</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e105 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e108 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e102 ">Survey</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e105 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e108 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e102 ">TerritoryContentTmplAsgnt</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e105 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e108 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e102 ">Topic</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e105 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e108 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e102 ">TopicAssignment</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e105 ">Data</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d240192e108 ">None</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important After you create these configurations, you must generate a metadata cache. This step is important because it makes sure that the mobile app accesses the latest metadata definitions, including any schema changes for supported objects.

#### See Also

- [Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.")
- [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.")