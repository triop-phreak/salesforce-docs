---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49ce3dc6ffcdd516c8f2c721a27cd1813cd03da267eb68475d35c9504336afc1
title: Create and Manage a Custom Tracked Link
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_tracking_custom_link_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_tracking_custom_link_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4d86580c4c789a811c5c88abd6080b446fb47d0591f3141651659e9c1c6b171
description: A custom tracked link reports clicks from content that you manage outside of Marketing Cloud Next, such as an ad, that points to a connected external website.
products:
  - Marketing
release: "264"
---
# Create and Manage a Custom Tracked Link

A custom tracked link reports clicks from content that you manage outside of Marketing Cloud Next, such as an ad, that points to a connected external website.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51446e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51446e52 ">To create a tracked link:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51446e52 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Any CMS workspace contributor
                role</p>
            </td>

          </tr>
        </tbody>
      </table>

## Create a Tracked Link

Tracked links collect data from site visitors. You’re responsible for complying with privacy laws and regulations applicable to your business. To protect the privacy of your site visitors, use the default consent banner on your external website to collect consent to track.

1. Verify that [web tracking is configured](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_tracking_external.htm&type=5&language=en_US) for the external site that your link will point to.
2. From your marketing workspace, click Add, and then select **Content**.
3. Select **Tracked Link** as the content type and then click **Create**.
4. Select a campaign to attribute click activity to.
5. Enter a destination URL.
    
    This URL must point to a page on an external website that’s configured to track activity back to Marketing Cloud Next.
6. Enter any applicable UTM parameters for your tracked link.
7. Save your work, and then publish the tracked link.

After you create and publish a tracked link, copy the URL from the content detail page. You can use the link in any piece of content.

## Unpublish a Tracked Link

To disable a tracked link and stop collecting data from it, unpublish the link. Before you unpublish a link, remove it from any content or set up a redirect URL

1. From your marketing workspace, open a tracked link, and then click **Unpublish**.
2. Review the warnings, and determine if any other changes are needed, and then click **Next**.
3. Decide when to publish the link.
    - To unpublish the link immediately, click **Unpublish Now**.
    - To unpublish the link at a later date, click **Schedule Unpublish**, and enter a date and time. Then, click **Schedule**.