---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 286076fbd3179307770e32441eaf5543618a8d1729a4312debbbcbd8298df5ac
title: Using Referrer Attributes in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_using_referrer_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_using_referrer_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 415767abf316d8e0ba2159c36d2dc0b02510e5c5ee30bc46da6425ff19972910
description: When configuring dynamic customer group attributes, specify referrer parameters.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Using Referrer Attributes in B2C Commerce

When configuring dynamic customer group attributes, specify referrer parameters.

Example:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34969e40">Attribute</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34969e43">Processing</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34969e40 ">Referrer URL (session.referrerURL)</td>

          <td data-label="Processing" class="slds-cell-wrap" style="vertical-align:top;" headers="d34969e43 ">
            <p>Salesforce B2C Commerce checks the referrer URL while processing the
              incoming HTTP request. This is done for requests to storefront sites only.
              B2C Commerce checks only referrers pointing to external URLs. URLs pointing
              to the current store are omitted.</p>
            <p>Re-evaluation triggers whenever the referrer changes. If the request
              includes no referrer or if the referrer is empty or invalid, re-evaluation
              isn't triggered.</p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The referrer can also change during a customer session, so B2C Commerce
                  checks the referrer on each new request. This occurs if the customer has an
                  active session on the server, leaves the server, for example for a Google
                  search, and then returns to the server.</div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34969e40 ">Referrer Host (session.referrerHost)</td>

          <td data-label="Processing" class="slds-cell-wrap" style="vertical-align:top;" headers="d34969e43 ">
            <p style="margin-bottom:0;">Uses the same handling as for the Referrer URL. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d34969e40 ">Referrer Keywords (session.referrer.Keywords)</td>

          <td data-label="Processing" class="slds-cell-wrap" style="vertical-align:top;" headers="d34969e43 ">
            <p>Uses the same handling as for the Referrer URL, plus the following:</p>
            <p>If the referrer is set and points to a popular search engine, such as
              Google, Bing, or Yahoo, a rule condition evaluates on the query/keywords
              string that the search engine submitted. For example, for www.google.com,
              this type of condition evaluates on the URL parameter
              <code>q=Demandware</code> submitted along with the referrer.
            </p>
            <p style="margin-bottom:0;">The B2C Commerce instance maintains a list of popular search engines and
              their query/keywords string.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Related Links

[Dynamic Customer Group Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_dynamic_customer_group_rules.htm&release=264.0.0&type=5 "A dynamic customer group has exactly one rule with one or more conditions. A condition is an individual line in the editor, for example, Company equals ‘Salesforce’.")

[Creating a Dynamic Customer Group](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_dynamic_customer_group.htm&release=264.0.0&type=5 "A dynamic customer group is a group with changing membership. Membership is based on purchase history, profile, address, or active data. You can also base membership on membership in system and static customer groups. You can't base membership on dynamic customer groups.")