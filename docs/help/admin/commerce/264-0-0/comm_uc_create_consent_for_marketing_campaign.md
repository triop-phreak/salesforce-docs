---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd1b9d51f6c70601a72a9b0b9b07a4fc8cc73f1e16967fb27635c894cc99df68
title: "Use Case: Set Up and Capture Shopper Consent for a Marketing Campaign"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_uc_create_consent_for_marketing_campaign.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_uc_create_consent_for_marketing_campaign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04f000d502d80867383a8e3c7223ae01ed6f69049385cd12f5ec8f898c087056
description: Promotional emails are a great way to increase sales and improve engagement with your Commerce store. Before you can start sending discounts to a customer, you need their explicit permission. In this use case, we show you how to configure consent across B2B and Marketing Cloud. Then, we walk you through how to create a promotional discount and add it to an email campaign.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Use Case: Set Up and Capture Shopper Consent for a Marketing Campaign

Promotional emails are a great way to increase sales and improve engagement with your Commerce store. Before you can start sending discounts to a customer, you need their explicit permission. In this use case, we show you how to configure consent across B2B and Marketing Cloud. Then, we walk you through how to create a promotional discount and add it to an email campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18061e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18061e59 ">To manage consent in Commerce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18061e59 ">Commerce Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18061e59 ">To manage consent in Marketing Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18061e59 ">
              <p>Marketing Cloud Manager</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Marketing Cloud Admin permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18061e59 ">To view consent data on record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18061e59 ">
              <p>Marketing Cloud Manager</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Marketing Cloud Admin permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18061e59 ">To view consent data in <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18061e59 ">Marketing Cloud Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18061e59 ">To access <span>Data 360</span> Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18061e59 ">System Administrator</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18061e59 ">To create an identity resolution rule set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18061e59 "><span>Data 360</span> Admin permission set</td>

          </tr>
        </tbody>
      </table>

Make sure these requirements are completed before you move on.

- [Enable Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_get_started.htm&language=en_US)
- [Enable an Enhanced CMS Workspace](https://help.salesforce.com/s/articleView?id=commerce.comm_cms_workspace.htm&language=en_US)
- [Enable the Refreshed Commerce App](https://help.salesforce.com/s/articleView?id=commerce.comm_refreshed_app.htm&language=en_US)
- [Turn On Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US)
- [Enable Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_overview.htm&language=en_US)
- [Install Marketing Cloud Data Kits](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_kits_install_main.htm&language=en_US)
- [Configure Identity Resolution](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_identity_resolution.htm&language=en_US)

You want to send your store customers a promotional email that includes a coupon code for a percentage off a product. First, configure consent settings in your B2B store, and then add consent components in the store. Next, start collecting consent data from your customers, create a promotional discount, and then add it to an email campaign in Marketing Cloud.

## Create a Consent to Capture Customer Emails

In the Commerce app, create a consent to display in your store for customers to opt in to marketing communications. The consent you collect in your store is connected to a communication subscription in Marketing Cloud.

See [Create and Manage Marketing Consents](https://help.salesforce.com/s/articleView?id=commerce.comm_marketing_consents_manage.htm&language=en_US) for more information.

1. In the navigation sidebar, from the Store dropdown menu, select the store.
2. Click **Settings** | **Messaging**.
3. In the Marketing Consents section, click **New**.
4. Enter a unique name that includes the store name, such as “NTO B2C Store - Marketing Promotions.”
    
    This value becomes the name of the communication subscription in Marketing Cloud.
5. Enter the checkbox text that a customer sees when they agree to receive marketing communications.
    
    You can’t update this text after you save it.
6. In the Store Pages field, select **Email Capture**.
7. Save your work .
    
    ![Image showing new consent screen with example text.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_mktg_uc_consent_example.png)

After a consent component is added to your store and consents are enabled, the consent will be visible to customers.

## Add a Consent Component to Your Store

Use Experience Builder to add and configure a consent component in your store. This component will display the marketing consent to your customers.

See [Marketing Consent Store Components](https://help.salesforce.com/s/articleView?id=commerce.comm_marketing_consents_components.htm&language=en_US) for more information.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note As of the Summer ‘25 release, the store template includes consent components in the footer and My Profile pages.

1. In the navigation sidebar, from the Store dropdown menu, select the store.
2. In the navigation sidebar, click **Website Design** | **Experience Builder**.
3. Navigate to the page where you want the consent to appear.
4. In the Components panel, search for the Email Sign Up Form component.
    
    ![Experience builder component menu search](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_mktg_uc_email_form.png)
5. Drag the component onto the page.
6. In the component settings, use the default text or update the field and button text as needed.
    
    ![Email sign up form component settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_mktg_uc_email_comp_settings.png)
7. Publish your changes.

After a consent component is added to your store and consents are enabled, the consent will be visible to customers.

## Enable Consents

In the Commerce app, enable consent to make your consents active in your store. Once consents are enabled, your customers can agree to receive marketing communications, and provide their email address.

See [Enable Marketing Consents](https://help.salesforce.com/s/articleView?id=commerce.comm_marketing_consents_enable.htm&language=en_US) for more information.

1. In the navigation sidebar, from the Store dropdown menu, select the store.
2. Click **Settings** | **Messaging**.
3. In the Marketing Consents section, enable consents.

## Create a Promotion

In the Commerce app, create a promotion that offers a discount off a product in your store.

See [Configure a Promotion for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_guided_workflow.htm&language=en_US) for more information.

1. In the navigation sidebar, from the Store dropdown menu, select the store.
2. Select **Promotions**, then click **New**.
3. Select the Percent Off Product template to automatically create a 10% off promotion for a single product.
    
    ![Promotion template screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_mktg_uc_promo_template.png)
    
    You can modify promotion details in the next steps.
4. In the New Promotion screen, check the Active box.
5. Populate other promotion fields as needed.
6. In the Discounts section, you can use the dropdown to edit the discount amount and target products.
    
    ![Edit discount section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_mktg_uc_discount_section.png)
7. In the Coupon section, click **Add**.
    1. In the Add Coupon screen, add a coupon code.
        
        ![Coupon code screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_mktg_uc_coupon_code.png)
    2. Populate other coupon fields as needed.
    3. Click **Save**.
8. In the New Promotion screen, click **Save**.

## Review Consent Settings for Marketing Cloud

Confirm that your consent settings are also configured in Marketing Cloud. This process includes making sure that the consent you created in your Commerce store appears as a communication subscription.

1. From **Setup** | **Marketing Cloud** | **Channels** | **Email**, confirm that consent validation is on for promotional email.
2. Check your Commerce Subscriptions.
    1. In the Marketing Cloud app, click **Consent**.
    2. On the Preferences Pages and Subscriptions tab, confirm that the consent you created in your Commerce store now appears as a commerce subscription.

## Create a Marketing Email and Share Your Promotion

Now you’re ready to create your promotional email! Start by creating a Marketing Cloud campaign, where you can edit the email to include the coupon code associated with your Commerce store promotion. Each campaign includes one or more flows, and each flow contains one or more content types, such as an email. In this example, you create a new campaign with a flow that includes a single email.

1. In Marketing Cloud, on the Campaigns tab, select **New**.
2. Name your campaign, enter the details that you need, and click **Save**.
3. On the Quick Start tab, select **Single Email**.
4. Set a schedule for your flow. To begin sending immediately, finish configuring your campaign and then select **Send Now** in the Schedule section.
5. In the Start Trigger section, click **Select Segment**.
    
    - Create a segment, or select an existing one.
    - To publish your segment, click **Publish** in the Start Trigger section. To send messages and preview segment membership, publish the segment first. If your segment hasn’t been published recently, we recommend that you publish it again so your segment is up to date.
    - Allow time for the segment to publish, and then refresh the page.
    - To preview who’s in the segment, click **Preview**.
6. In the Send Email Message section, edit your email. For detailed steps, see [Create an Email in Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_email_create.htm&language=en_US).
    1. In the editor, select an optional brand.
    2. Add or move components to create the layout that you want.
    3. Give your email a title for internal use and write a subject line.
    4. Set the Message Purpose to Promotional.
    5. To share a coupon code, add the code to a Paragraph or HTML component and style the text as needed.
    6. To comply with consent and privacy regulations, [include your organization’s address and an opt-out link](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_email_canspam.htm&language=en_US).
    7. Save your work.
    8. When you’re ready to use the email with your campaign, publish it. You can’t activate a campaign flow that contains an email until the email is published.
    9. Preview and test your email.
    10. If you make any changes to your content, make sure to republish it.
7. Configure the remaining settings for your email.
    1. In Send Email Message section, under Configuration, click **Configure**
    2. Review the email name, sender details, and tracking options.
    3. Select the communication subscription related to the consent you created in your Commerce store.
8. When you’re done, activate the campaign.
9. Decide when to republish your segment, and then finish activating the campaign.

After your campaign is activated and emails begin sending, review your [Marketing Performance](https://help.salesforce.com/s/articleView?id=mktg.mktg_reporting.htm&language=en_US) metrics to see how customers engage with your email and promotion.

#### See Also

- [Manage Marketing Consents for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_marketing_consents_intro.htm&release=264.0.0&type=5 "Use the Commerce Messaging workspace to create customer consent messages to capture emails and grow your marketing campaigns. Marketing consents for B2B requires the CommerceMessagingAddOn license, which is packaged with Commerce Growth or Advanced editions. You'll need an enhanced CMS workspace and the refreshed Commerce app. It also requires Marketing Cloud and Data 360 and it uses Data 360 credits. Reach out to your account executive to learn more about credit usage. Marketing consents aren’t available for Reorder or Pay Now stores.")
- [_Trailhead_: The Combined Power of Marketing Cloud Next and Commerce Cloud](https://trailhead.salesforce.com/content/learn/modules/the-combined-power-of-marketing-cloud-and-commerce-cloud)