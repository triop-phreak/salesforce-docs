---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 786ce1864863b37c63d080534b1789a807f963820aec419c1c6da6955f20a02e
title: Common Business Requirements for Referral Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_promotion_prerequisite_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_promotion_prerequisite_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f22f2188de069aba602681ff668373749bc42ff875eb6a5ad2461f29da41aeb
description: Before you create referral promotions, map some of the most common business requirements to the prerequisites for creating a promotion.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Common Business Requirements for Referral Promotions

Before you create referral promotions, map some of the most common business requirements to the prerequisites for creating a promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18342e72">Business Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18342e75">Prerequisites</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d18342e72 ">A bank wants to run a promotion for the customers in Spain that rewards advocates and
              their referred friends when friends receive a new credit card.</td>

            <td data-label="Prerequisites" class="slds-cell-wrap" style="vertical-align:top;" headers="d18342e75 ">
              <ul>
                <li>Promotion's target audience—A <span>Data 360</span> segment with customers from Spain</li>

                <li>Promotion's journal subtypes for eligible activities:<ul>
                    <li>Journal subtype for friend's eligible activity—Friend Received Credit
                      Card</li>
                    <li>Journal subtype for advocate's eligible activity—Advocate Rewarded for
                      Friend's Credit Card</li>
                  </ul>
                </li>

                <li>Promotion's template stages:<ul>
                    <li>Promotion Launched</li>
                    <li>Advocate Joins Promotion</li>
                    <li>Advocate Refers Friend</li>
                    <li>Friend Applies for Credit Card</li>
                    <li>Friend Receives Credit Card<p>Both advocates and their friends are rewarded at this
                        stage.</p>
                    </li>
                  </ul>
                </li>

                <li>Promotion's rewards:<ul>
                    <li>Extended reward for friends— Enjoy a waived annual credit card fee for the first year</li>
                    <li>Voucher for advocates—Get a US $20 voucher</li>
                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d18342e72 ">A hotel wants to run a promotion for all customers that rewards friends who book a
              stay and rewards advocates when friends complete a stay at the hotel.</td>

            <td data-label="Prerequisites" class="slds-cell-wrap" style="vertical-align:top;" headers="d18342e75 ">
              <ul>
                <li>Promotion's journal subtypes for eligible activities:<ul>
                    <li>Journal subtype for friend's eligible activity—Friend Booked Stay</li>
                    <li>Journal subtype for advocate's eligible activity—Friend Completed Stay</li>
                  </ul>
                </li>

                <li>Promotion's template stages:<ul>
                    <li>Promotion Launched</li>
                    <li>Advocate Joins Promotion</li>
                    <li>Advocate Refers Friend</li>
                    <li>Friend Booked a Stay<p>Friends are rewarded at this stage.</p>
                    </li>
                    <li>Friend Completed Their Stay<p>Advocates are rewarded at this stage.</p>
                    </li>
                  </ul>
                </li>

                <li>Promotion's rewards:<ul>
                    <li>Voucher for friends—Get a free spa weekend</li>
                    <li>Extended reward for advocates—Get a $30 gift card</li>
                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d18342e72 ">A hotel want to run a promotion for skiing enthusiasts that only rewards advocates
              when their referred friends complete a skiing event at the hotel.</td>

            <td data-label="Prerequisites" class="slds-cell-wrap" style="vertical-align:top;" headers="d18342e75 ">
              <ul>
                <li>Promotion's target audience—A campaign with skiing enthusiasts</li>

                <li>Promotion's journal subtypes for advocate's eligible activity—Friend Completed
                  Skiing Event</li>

                <li>Promotion's template stages:<ul>
                    <li>Promotion Launched</li>
                    <li>Advocate Joins Promotion</li>
                    <li>Advocate Refers Friend</li>
                    <li>Friend Signed Up for Skiing Event</li>
                    <li>Friend Checked in for Skiing Event<p>Advocates are rewarded at this stage.</p>
                    </li>
                  </ul>
                </li>

                <li>Promotion's rewards for advocates—Free skiing equipment for your next trip</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>