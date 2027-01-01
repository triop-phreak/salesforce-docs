---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a71b9bde07d79a6a2e51994f1383c110b6f6bb420983d79b3ea56cba0f1f6b3
title: Salesforce Starter Edition Allocations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/overview_limits_starter.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.overview_limits_starter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 957473485cf04304a99958b68fd43a8c084d5aa573052a1abec0887f1a5fdd3a
description: Amounts for the Starter edition.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Salesforce Starter Edition Allocations

Amounts for the Starter edition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong> edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45286e57">FEATURE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45286e60">ALLOCATION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45286e63">NOTES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FEATURE" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e57 ">Active validation rules per object</td>

            <td data-label="ALLOCATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e60 ">20</td>

            <td data-label="NOTES" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="FEATURE" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e57 ">Custom apps</td>

            <td data-label="ALLOCATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e60 ">0 </td>

            <td data-label="NOTES" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e63 ">Lightning apps, custom apps, and custom tabs that are contained in a managed package
              that’s publicly posted on AppExchange don’t count against the allocations for your
              Salesforce edition.</td>

          </tr>
          <tr class="">
            <td data-label="FEATURE" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e57 ">Custom big objects</td>

            <td data-label="ALLOCATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e60 ">10</td>

            <td data-label="NOTES" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="FEATURE" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e57 ">Custom fields per object</td>

            <td data-label="ALLOCATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e60 ">25</td>

            <td data-label="NOTES" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e63 ">
              <p>An org can’t have more than 900 custom fields on most object types, regardless of the
                edition or source of those fields. In addition to the limits listed above, you can install
                custom fields from AppExchange for a total of 900 fields. For example, you can create 800
                custom fields on an object in the Unlimited Edition, plus install 100 custom fields from a
                managed package that are limited to specific objects. Additional restrictions apply for
                activities, long text area fields, relationship fields, and roll-up summary fields. </p>
              <p style="margin-bottom:0;">For
                custom compound fields, each component counts as one custom field toward your org’s
                allocations. Each geolocation field counts as three custom fields: one for latitude, one
                for longitude, and one for internal use. Similarly, each custom address field counts as
                nine custom fields: one each for street, city, postal code, country code, state code,
                geocode accuracy level, longitude, and latitude, plus one for internal use. Additional
                restrictions apply for activities, long text area fields, relationship fields, and roll-up
                summary fields. See <a href="https://help.salesforce.com/articleView?id=platform.custom_field_allocations.htm&amp;language=en_US" target="_blank">Custom Fields Allowed Per Object</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FEATURE" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e57 ">Custom objects</td>

            <td data-label="ALLOCATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e60 ">0</td>

            <td data-label="NOTES" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e63 ">
              <p>The custom objects that are contained in a managed package that’s publicly posted on
                AppExchange don’t count against the allocations for your Salesforce edition. At the same
                time, an org can’t have more than 3,000 custom objects, regardless of the source or
                namespace of those objects. For example, in Unlimited Edition: 2,000 custom objects created,
                1,000 custom objects installed by packages.</p>
              <p style="margin-bottom:0;"> Soft-deleted custom objects and their data
                count against your limits. We recommend that you hard delete or erase custom objects you no
                longer need. For usage restrictions that apply to Sales Cloud, Service Cloud, and Sales
                &amp; Service Cloud, see <a href="https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/misc/sales-service-contractual-restrictions.pdf" target="_blank">this document</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FEATURE" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e57 ">Custom tabs</td>

            <td data-label="ALLOCATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e60 ">0</td>

            <td data-label="NOTES" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e63 ">Lightning apps, custom apps, and custom tabs that are contained in a managed package that’s publicly posted on AppExchange don’t count against the allocations for your Salesforce edition.</td>

          </tr>
          <tr class="">
            <td data-label="FEATURE" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e57 ">Field history tracking: maximum standard or custom fields tracked for standard or
              custom objects</td>

            <td data-label="ALLOCATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e60 ">20</td>

            <td data-label="NOTES" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="FEATURE" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e57 ">Users: maximum create</td>

            <td data-label="ALLOCATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e60 ">Unlimited</td>

            <td data-label="NOTES" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="FEATURE" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e57 ">Users: maximum created (Chatter Free)</td>

            <td data-label="ALLOCATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e60 ">5,000</td>

            <td data-label="NOTES" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="FEATURE" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e57 ">Web-to-Case: maximum new cases generated in a 24–hour period</td>

            <td data-label="ALLOCATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e60 ">55,000</td>

            <td data-label="NOTES" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d45286e63 ">If your org exceeds its daily Web-to-Case or Web-to-Lead amount, the
              default case owner or default lead creator receives a notification email that contains
              information about the case or lead. When your org reaches the 24-hour max, Salesforce stores
              additional requests in a pending request queue that contains Web-to-Case and Web-to-Lead
              requests. The requests are submitted when the amount refreshes. The pending request queue
              has an allocation of 50,000 combined requests. If your org reaches the pending request
              maximum, additional requests are rejected and not queued. Your admin receives email
              notifications for the first five rejected submissions. Contact Salesforce Customer Support
              to change your org’s pending request allocation.</td>

          </tr>
          <tr class="">
            <td data-label="FEATURE" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e57 ">Web-to-Lead: maximum new leads generated in a 24–hour period</td>

            <td data-label="ALLOCATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d45286e60 ">55,000</td>

          </tr>
        </tbody>
      </table>

For marketing allocations and limits, see [Marketing Considerations for Salesforce Starter and Pro Suite](https://help.salesforce.com/s/articleView?id=xcloud.starter_marketing_considerations.htm&language=en_US).