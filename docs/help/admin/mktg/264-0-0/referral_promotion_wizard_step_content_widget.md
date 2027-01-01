---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2e2cbb2bf056e760e116df7a1d8c9ae1d8654c68d3bdaa80fb58b81b10f35f8
title: The Refer a Friend Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_promotion_wizard_step_content_widget.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_wizard_step_content_widget.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08bf311b26c00983d996e0d4d1a171aeae199b580baa665a557f0df2a29ef623
description: Every referral promotion comes with a widget that allows advocates to sign up for the promotion and then send referral emails and SMS messages to their friends.. The widget also allows people visiting the brand’s site to sign up with the brand and then join the referral promotion. After you customize the widget based on the brand’s guideline, admins can embed the widget’s flexcard on Experience Cloud sites or external sites. On the Referral Promotion guided flow, the widget is placed in the Promotion Launched stage.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# The Refer a Friend Widget

Every referral promotion comes with a widget that allows advocates to sign up for the promotion and then send referral emails and SMS messages to their friends.. The widget also allows people visiting the brand’s site to sign up with the brand and then join the referral promotion. After you customize the widget based on the brand’s guideline, admins can embed the widget’s flexcard on Experience Cloud sites or external sites. On the Referral Promotion guided flow, the widget is placed in the Promotion Launched stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Widget States

The Refer A Friend widget consists of these states:

 
| State | What Viewers Can Do |
| --- | --- |
| New Advocate | Sign up as a new customer and then join the promotion. |
| Advocate Not Registered | Join the referral promotion. |
| Registered Advocate | Share their referral code with friends through email, SMS, or social media. |
| Display Error | If this error occurs multiple times, admins can verify the configurations used to embed the widget on the site. |

## Considerations to Customize Widgets

- Advocates can sign up and refer friends by using mobile numbers only when you use Marketing Cloud Next as the communication method.
- If your brand is running the referral program in a geographic region where the brand must get the consent of advocates before they join or refer their friends, you can edit the widget’s flexcard in Omnistudio’s Flexcard Designer to add a link to the referral promotion’s terms and conditions and add a checkbox for advocates to provide their consent.

## Widget State Support

The capabilities supported by the widget depend on where you host the widget.

- Experience Cloud sites: Only authenticated users can access the widget. The widget state shown to the logged user depends on whether they signed up for the promotion.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_important.png)
    
    Important Guest user access to the widget from Experience Cloud sites isn’t supported.
- External sites: The state of the widget depends on the authentication and authorization information passed by using OmniOut. Use proxy servers or any other mechanisms to manage this information.

Here’s a table that describes who can view each widget state.

  
| State | Experience Cloud Sites | External Sites |
| --- | --- | --- |
| New Advocate | Not supported | Users who don’t have a contact record in Salesforce. |
| Advocate Not Registered | Authenticated users who haven’t signed up for the promotion. | Authenticated and authorized users who haven’t signed up for the promotion. |
| Registered Advocate | Authenticated users who signed up for the promotion. | Authenticated and authorized users who signed up for the promotion. |
| Display Error | Authenticated users if the widget can’t get the details of the referral program, promotion, or the user viewing the widget. | All users if the widget can’t get the details of the referral program, promotion, or the user viewing the widget. |

## New Advocate State

In this state, you can:

- Show or hide the Mobile Number and Email fields
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_note.png)
    
    Note Members must provide either an email address or a mobile number to sign up.
- Change the help text
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_note.png)
    
    Note To sign up using a mobile number, advocates must enter their phone number in E.164 format (for example, +15555551212). We recommend providing help text on the form to guide advocates.
- Add a background color or image
- Change the padding and height
- Change the header image or remove the header section
- Change the content of the widget, including the content formatting
- Change the button text, including the button formatting

![New customer widget state](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/widget_new_customer.png)

## Advocate Not Registered State

In this state, you can:

- Add a background color or image
- Change the padding and height
- Change the header image or remove the header section
- Change the content of the widget, including the content formatting
- Change the button text, including the button formatting

![Unenrolled customer widget state](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/widget_unenrolled_customer.png)

## Registered Advocate State

In this state, you can:

- Add a background color or image
- Change the padding and height
- Change the header image or remove the header section
- Change the content of the widget, including the content formatting
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_important.png)
    
    Important Advocates can enter up to 10 comma-separated email addresses or mobile numbers to refer friends. Mobile numbers must use the standard E.164 format (for example, +15555551212). We recommend providing help text on the widget to guide advocates on these requirements.
- Change the button text, including the button formatting
- Add redirect links to the social media platforms where advocates can share their referral code or remove social media icons
- Rebrand the subject that’s automatically added to the advocate’s social media post then they share their referral code on a social media platform
- Add icons and redirect links of the three additional social media platforms where advocates can share their referral code

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip To let advocates share their referral code on Telegram, add the icon and the redirect link for Telegram.

![Enrolled customer widget state](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/referral_marketing/images/widget_enrolled_customer.png)

## Display Error State

In this state, you can:

- Add a background color or image
- Change the padding and height
- Change the error message header

## Widget Preview

After you customize and save the widget, you’re redirected to preview your widget. In the preview, you can review the look and feel of your customized widget.

To preview the widget states, provide values for these preview parameters:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2493e414">State</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2493e417">Preview Parameters</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" style="vertical-align:top;" headers="d2493e414 ">New Advocate</td>

            <td data-label="Preview Parameters" class="slds-cell-wrap" style="vertical-align:top;" headers="d2493e417 ">
              <ul>
                <li>Referral Program Name—Enter the name of the referral program</li>

                <li>Promotion Code—Enter the code of your promotion.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" style="vertical-align:top;" headers="d2493e414 ">Advocate Not Registered</td>

            <td data-label="Preview Parameters" class="slds-cell-wrap" style="vertical-align:top;" headers="d2493e417 ">
              <ul>
                <li>Referral Program Name—Enter the name of the referral program</li>

                <li>Promotion Code—Enter the code of your promotion.</li>

                <li>Advocate Contact Email—Enter the email address of a contact in the org</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="State" class="slds-cell-wrap" style="vertical-align:top;" headers="d2493e414 ">Display Error</td>

            <td data-label="Preview Parameters" class="slds-cell-wrap" style="vertical-align:top;" headers="d2493e417 ">Enter an incorrect value for any of the parameters or a combination of
              parameters to view the various errors that appear when the widget can’t get the
              display context.</td>

          </tr>
        </tbody>
      </table>

## Widget Activation

After you preview the widget, activate it.

Admins can only embed activated widgets on Experience Cloud sites and external sites. Admins can embed the widget on external sites by using Lightning Out 2.0 or Omniout. See [Embed Referral Marketing Widget on External Sites by Using Lightning Out 2.0](https://help.salesforce.com/s/articleView?id=mktg.referral_embed_widget_external_sites.htm&release=264.0.0&type=5 "After you create and activate a widget, you can deploy widgets on your company's website or external portals by using OmniOut, Lightning Out 2.0, or both.") and [Omnistudio for Referral Marketing](https://help.salesforce.com/s/articleView?id=mktg.referral_setup_omnistudio.htm&release=264.0.0&type=5 "Referral Marketing’s promotion widget template is based on Omnistudio’s Flexcard. When you install the Omnistudio package in the org, marketing managers can design widgets for their promotions and embed promotion widgets on Experience Cloud sites or external websites."). Admins need the widget's .zip file to embed the widget on external sites using OmniOut.

## Watch and Learn

To learn how to customize a widget to suit your company’s branding, watch [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/resources-global/_corporate/images/play_btn.png) Design Widgets As Per Your Company’s Branding](https://salesforce.vidyard.com/watch/HgpYEnntaoKTTCGtnyXPEu)

- **[Create a Custom Refer A Friend Widget](https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_wizard_step_create_widget.htm&release=264.0.0&type=5)**  
    On the Referral Promotion guided flow, marketing managers can change the style and text of the Refer A Friend widget, but they can’t add a customer input or a custom widget state. To customize the business logic or add components—such as mobile number field, consent checkbox, or terms and conditions—create and customize the widget's Apex class. Then, update the widget’s data source so that Referral Marketing uses the class when users access the widget.

#### See Also

- [_Salesforce Help_: OmniOut](https://help.salesforce.com/s/articleView?id=xcloud.os_omniout.htm&language=en_US)
- [_Salesforce Help_: OmniStudio Flexcard Designer](https://help.salesforce.com/s/articleView?id=xcloud.widgets_omnistudio_flexcard_designer.htm&language=en_US&type=5)