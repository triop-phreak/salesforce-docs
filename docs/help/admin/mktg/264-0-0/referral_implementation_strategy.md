---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b04e7cf7bc4b1a834795e9c9a54f9fae39e212e426cf7501dd362f47ec41e5e
title: Considerations for Referral Marketing Implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_implementation_strategy.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_implementation_strategy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b86df39434b10d3c7ad069dffcdc49fd1b63f9a3e22a7085b38ae8779719c49
description: When you plan your brand’s Referral Marketing implementation strategy, you must account for certain key considerations.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Referral Marketing Implementation

When you plan your brand’s Referral Marketing implementation strategy, you must account for certain key considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Person Account

Referral Marketing uses both contacts and person accounts to store information about advocates and their referred friends. Before you implement Referral Marketing in your company's org, we recommend you to set up [Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person.htm&language=en_US).

If you have a limitation on setting up person accounts in your org, you can still implement Referral Marketing. The process of enrolling advocates and tracking referral activities differs from the standard procedure. For more details, refer to these sections:

- [Advocate Enrollment Without Person Account](https://help.salesforce.com/s/articleView?id=mktg.referral_enrollment_without_person_account.htm&release=264.0.0&type=5 "When you don’t have person accounts enabled in your org, the process of enrolling advocates differs from the standard procedure.")
- [Referral Activity Tracking Without Person Account](https://help.salesforce.com/s/articleView?id=mktg.referral_activities_without_person_account.htm&release=264.0.0&type=5 "When you don’t have person accounts enabled in your org, the process of tracking activities differs from the standard procedure.")

## Active Advocate Count

With the Referral Marketing license, your brand can have 100,000 active advocates. An active advocate represents a customer’s active engagement with an active referral promotion. The active advocate count denotes the number of customers that the brand is actively engaging through their referral promotions.

Salesforce considers an advocate as active only when:

- The promotion that the advocate is a part of is active
- The Loyalty Program Member Promotion record that associates an advocate with a promotion is active.

If a customer is an active advocate of two active referral promotions, then the active advocate count of the customer is two. If a customer is engaged in multiple promotions, then each promotion engagement is counted as one active advocate.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip To onboard more than 100,000 active advocates, inquire with your company’s Salesforce rep about additional advocate packs.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_example.png)

Example Here are a few examples of how the active advocate count is calculated:<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9172e133">Business Scenario</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9172e135">Active Advocate Count</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e133 ">A brand has three promotions, two are active and one is inactive. Among the two
                  active promotions, one has 27,000 active advocates and the other has 13,000 active
                  advocates. The inactive promotion has 6,000 active advocates.</td>
                <td data-label="Active Advocate Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e135 ">40,000 (27,000 plus 13,000)</td>
              </tr>
              <tr class="">
                <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e133 ">A brand has two active promotions. In one promotion, there are 65,250 active
                  advocates and 500 inactive advocates. The second promotion has 17,000 active
                  advocates and 720 inactive advocates.</td>
                <td data-label="Active Advocate Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e135 ">82,250 (65,250 plus 17,000)</td>
              </tr>
              <tr class="">
                <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e133 ">A brand starts off with two active promotions. The two promotions have 1,500
                  and 1,000 active advocates. 200 customers join each promotion as advocates.</td>
                <td data-label="Active Advocate Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e135 ">2,500 (1,500 plus 1,000)</td>
              </tr>
              <tr class="">
                <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e133 ">A brand has one active promotion and adds 500 customers to the promotion as
                  active advocates when the promotion is launched. After the launch, another 200
                  customers join as active advocates.</td>
                <td data-label="Active Advocate Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e135 ">700 (500 plus 200)</td>
              </tr>
              <tr class="">
                <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e133 ">A customer joins five promotions, out of which two promotions are now
                  inactive.</td>
                <td data-label="Active Advocate Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e135 ">3 (5 minus 2)</td>
              </tr>
              <tr class="">
                <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e133 ">A brand has 60,000 advocates who are part of active promotions but 15,000 of
                  these advocates don’t have active Loyalty Program Member Promotion records.</td>
                <td data-label="Active Advocate Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e135 ">45,000 (60,000 minus 15,000)</td>
              </tr>
              <tr class="">
                <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e133 ">A brand has 90,000 active advocates and is expected to add another 30,000
                  advocates in the upcoming year based on the estimates from their planned
                  promotions.</td>
                <td data-label="Active Advocate Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e135 ">
                  <p>120,000 (90,000 plus 30,000)</p>
                  <p style="margin-bottom:0;">In this scenario, the brand is expected to have
                    20,000 more active advocates than provisioned by the Referral Marketing license.
                    The brand can contact their Salesforce rep to purchase additional advocate packs
                    for the additional 20,000 active advocates.</p>
                </td>
              </tr>
            </tbody>
          </table>

## Referral Marketing APIs

To integrate your referral program with external systems, use the set of business APIs available with Referral Marketing. The number of times that you run the Referral Marketing APIs count against your Referral Marketing org’s API limits.

## Key Considerations for Marketing Cloud Engagement

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9172e202">Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9172e205">Consideration</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e202 ">Super Messages</td>

            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e205 ">Referral Marketing sends emails to a referral program’s advocates and their
              referred friends by using journeys in Marketing Cloud Engagement. When marketing
              managers design referral promotions, they finalize the emails that they send to
              advocates and friends. The emails that are sent for referral programs and their
              promotions count against your Super Messages count in Engagement.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e202 ">Connection</td>

            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e205 ">Before marketing managers create and run referral promotions, the admin must
              set up the connection between Referral Marketing and the brand’s Engagement business
              unit. Without the connection, promotion emails aren’t sent to advocates and their
              referred friends. If the company has multiple Engagement business units, the admin
              can connect Referral Marketing with all business units that send referral promotion
              emails. For more information on the tasks involved in connecting Referral Marketing
              with business units, see <a href="https://help.salesforce.com/s/articleView?id=mktg.referral_setup_mc_org_connection.htm&amp;release=264.0.0&amp;type=5" title="Marketing Cloud Engagement journeys send emails to advocates and their friends at different stages of a referral promotion. To send promotion emails with journeys, connect Referral Marketing with Engagement business units. To set up the connection, complete the required setup tasks in your Engagement business units and in Referral Marketing.">Business Unit Connection in Marketing
                Cloud Engagement</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e202 ">Journey Customizations</td>

            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e205 ">After marketing managers activate a promotion, journeys are created in the
              brand’s connected Engagement business unit. An Engagement user can customize the
              journeys and the emails used in the journeys. For example, customize the journeys to
              send mobile notifications or WhatsApp messages to advocates and their referred
              friends. To learn more about Referral Marketing’s marketing journeys, see <a href="https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_activation_result.htm&amp;release=264.0.0&amp;type=5" title="After a promotion is activated, journeys are created for each stage of the promotion in the Marketing Cloud Engagement business unit associated with the promotion. Advocates who belong to the promotion's referral program and belong to the promotion's target audience can join the promotion and refer their friends from the promotion's start date. Referred friends can also start to engage with the brand for the first time by using the advocate's referral link or code.">What Happens After a Promotion is Activated</a> and <a href="https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_journey_extend.htm&amp;release=264.0.0&amp;type=5" title="The journeys that are created in Referral Marketing’s connected Marketing Cloud Engagement org for activated promotions can be customized after a promotion is activated. The journeys can be customized based on the promotion’s marketing and communications strategy. For example, you can add a push notification to the journeys.">Customize Promotion
                Journeys in Marketing Cloud Engagement</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e202 ">Profile Center Link in Emails</td>

            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d9172e205 ">
              <p>Referral promotion emails that are sent using Marketing Cloud Engagement don't
                include the link to Profile Center by default and marketing managers can't
                activate promotions when the Profile Link Check setting is turned on in Marketing
                Cloud Engagement.</p>
              <p style="margin-bottom:0;">To include the Profile Center link in referral promotions, edit referral
                promotion email templates and add the required Profile Center details.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Website_: Super Messages](https://www.salesforce.com/marketing/sms-ratio-updates/)
- [_Salesforce Developer Limits and Allocations Quick Reference_: API Request Limits and Allocations](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm)