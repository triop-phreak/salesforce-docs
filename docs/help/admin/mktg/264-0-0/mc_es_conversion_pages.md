---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc31a6cd8ba18ced0c0d596eab447251477f30dc5b78aa28e36745f222b00468
title: Conversion Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_conversion_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_conversion_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04f1f196b7aec9c6336635eb6ee91fe3583d09cc8b895de84e6678ed9dd674c6
description: Set up your conversion pages in Email Studio to track click-through data at a deeper level.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Conversion Pages

Set up your conversion pages in Email Studio to track click-through data at a deeper level.

When a subscriber clicks through your landing page to a page where you want to capture data about the subscriber's activities (such as purchases made), that destination page known as the conversions page must do the following:

- Either accept the parameter values from the landing page or retrieve these values from a cookie.
- Build an XML string with the data you want to return to the system.
- Use an image tag to capture the conversion and return the XML string to the system. This image tag can be added to any page on your website, to track hits from the landing page to other pages.

## XML String

Use the following tags in the XML string, which your conversions page returns to the system:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25664e52">XML Tag</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25664e55">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="XML Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e52 ">&lt;action&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e55 ">Required tag that must contain the value conversion.</td>

          </tr>
          <tr class="">
            <td data-label="XML Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e52 ">&lt;BatchID&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e55 ">Required tag containing the triggered send batch ID, which was passed from the
              system to the landing page via the jb parameter. If you’re using conversion tracking
              together with interactions, this tag is required. If you’re using conversion
              tracking without interaction, this tag is recommended but optional.</td>

          </tr>
          <tr class="">
            <td data-label="XML Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e52 ">&lt;conversion_link_id&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e55 ">Required tag containing a unique numeric identifier for this conversions page.
              Every conversions page that is passing data to the system by a unique
              number.</td>

          </tr>
          <tr class="">
            <td data-label="XML Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e52 ">&lt;data&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e55 ">
              <p>Optional tag for passing transactional data about the subscriber's activity on
                the conversions page. </p>
              <p>This tag must contain the following options, with the
                values enclosed in quotation marks:</p>
              <ul>
                <li>Amt Numeric; the value of the transaction.</li>

                <li> Unit Alphanumeric; the unit of measurement for this transaction.</li>

                <li>Accumulate Boolean (true or false); whether the amt values are be
                  accumulated.</li>

              </ul>
              <p>Sample syntax for this
                tag:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;p&lt;data amt="100" unit="Dollars" accumulate="true"/&gt;</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="XML Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e52 ">&lt;data_set&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e55 ">Wrapper for the optional set of &lt;data&gt; tags.</td>

          </tr>
          <tr class="">
            <td data-label="XML Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e52 ">&lt;display_order&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e55 ">Required tag containing a number that represents the order in which the
              conversions page is displayed in the Conversions Tracking.</td>

          </tr>
          <tr class="">
            <td data-label="XML Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e52 ">&lt;sub_id&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e55 ">Required tag containing the subscriber ID that was passed from the system to
              the landing page via the sub_id parameter.</td>

          </tr>
          <tr class="">
            <td data-label="XML Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e52 ">&lt;email&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e55 ">Required tag containing the subscriber email address that was passed from the
              system to the landing page via the e parameter. This tag can contain a blank value.
              If multiple subscribers in the account have the same email address value, enter a
              blank value for email address.</td>

          </tr>
          <tr class="">
            <td data-label="XML Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e52 ">&lt;job_id&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e55 ">Required tag containing the job ID that was passed from the system to the
              landing page via the j parameter.</td>

          </tr>
          <tr class="">
            <td data-label="XML Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e52 ">&lt;link_alias&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e55 ">
              <p>Required tag containing the name to be displayed in the tracking information
                for this conversions page.</p>
              <div>
                <p>Sample syntax for a conversions page that you want to
                  identify as Products page:
                </p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;link_alias&gt;Products page&lt;/link_alias&gt;</code></pre>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="XML Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e52 ">&lt;list&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e55 ">Required tag containing the list ID followed by an underscore and the type of
              email, HTML, or text, for this subscriber that was passed from the system to the
              landing page via the l parameter.</td>

          </tr>
          <tr class="">
            <td data-label="XML Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e52 ">&lt;member_id&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e55 ">Required tag containing the member ID that was passed from the system to the
              landing page via the mid parameter.</td>

          </tr>
          <tr class="">
            <td data-label="XML Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e52 ">&lt;original_link_id&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e55 ">Required tag containing the ID of the URL the subscriber clicked in the email,
              which was passed from the system to the landing page via the u parameter.</td>

          </tr>
          <tr class="">
            <td data-label="XML Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e52 ">&lt;system_name&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e55 ">Required tag that must contain the value tracking.</td>

          </tr>
        </tbody>
      </table>

Here’s an example of an XML string.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note Be sure to eliminate any extra spaces from the XML string. Omit spaces between XML tags or between an element start tag and end tag. See the Image Tag section for more details on how to pass this XML string to the system.

```
<system>
    <system_name>tracking</system_name>
    <action>conversion</action>
    <member_id>20496</member_id>
    <job_id>162951</job_id>
    <email></email>
    <sub_id>91428539</sub_id>
    <list>84560_HTML</list>
    <original_link_id>3531372</original_link_id>
    <BatchID>36</BatchID>
    <conversion_link_id>1</conversion_link_id>
    <link_alias>Tennis Ball Product Display Page</link_alias>
    <display_order>3</display_order>
    <data_set>
    <data amt="100" unit="Dollars" accumulate="true"/>
    </data_set>
</system>
```

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25664e232">Examples</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25664e235">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e232 ">Image Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e235 ">
              <p>To track hits to your conversions page, you add the image tag to those pages.
                Also, you can insert the image tag on any other page you want to track as well
                (pages to which a user has navigated from links in your email or on your landing
                pages).</p>
              <p>Be sure to include the image tag only if the user who has navigated to
                the page entered your site through the email link. Here’s the basic syntax to use
                for your image
                tag:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;img src='https://click.exacttarget.com/conversion.aspx?xml=[Your XML Statement Here]' width="1" height="1"&gt;</code></pre>
              <p style="margin-bottom:0;">This
                example is for the S1 instance. For other instances, use the string
                click.s#.exacttarget.com instead of click.exacttarget.com. Replace s# with the
                instance you are on for click.s#.exacttarget.com. For example, if you are on S4
                use click.s4.exacttarget.com.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e232 ">Example with No Transactional Data Included</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e235 ">
              <p>Here’s an example of simply recording that a subscriber visited the conversions
                page, with no additional data passed in the &lt;data_set&gt;
                tags:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;img src = 
'https://click.exacttarget.com/conversion.aspx?xml=&lt;system&gt;&lt;system_name&gt;tracking&lt;/system_name&gt;&lt;action&gt;conversion&lt;/action&gt;&lt;member_id&gt;20496&lt;/member_id&gt;
&lt;job_id&gt;13919&lt;/job_id&gt;&lt;email&gt;&lt;/email&gt;&lt;sub_id&gt;91428539&lt;/sub_id&gt;&lt;list&gt;11456_HTML&lt;/list&gt;
&lt;original_link_id&gt;137476&lt;/original_link_id&gt;&lt;BatchID&gt;36&lt;/BatchID&gt;
&lt;conversion_link_id&gt;2&lt;/conversion_link_id&gt;&lt;link_alias&gt;KayakPage&lt;/link_alias&gt;
&lt;display_order&gt;2&lt;/display_order&gt;&lt;data_set&gt;&lt;/data_set&gt;&lt;/system&gt;' width = "1" height ="1"&gt;</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e232 ">Example with Transactional Data</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25664e235 ">
              <p>This example includes transactional data recorded on the conversions page.</p>
              <p>Wrap the URL in single quotes.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;img src = 
'https://click.exacttarget.com/conversion.aspx?xml=&lt;system&gt;&lt;system_name&gt;tracking&lt;/system_name&gt;
&lt;action&gt;conversion&lt;/action&gt;&lt;member_id&gt;20496&lt;/member_id&gt;&lt;job_id&gt;13919&lt;/job_id&gt;&lt;email&gt;&lt;/email&gt;
&lt;sub_id&gt;91428539&lt;/sub_id&gt;&lt;list&gt;11456_HTML&lt;/list&gt;&lt;original_link_id&gt;137476&lt;/original_link_id&gt;&lt;BatchID&gt;36&lt;/BatchID&gt;&lt;conversion_link_id&gt;2&lt;/conversion_link_id&gt;&lt;link_alias&gt;KayakPage&lt;/link_alias&gt;
&lt;display_order&gt;2&lt;/display_order&gt;
&lt;data_set&gt;&lt;data amt="6.55" unit="Dollars" accumulate="true"/&gt;&lt;data amt="1.0" unit="Number of Roses" accumulate="true"/&gt;&lt;data amt="1.0" unit="Number of Lilacs" accumulate="true"/&gt;&lt;/data_set&gt;&lt;/system&gt;' width = "1" height ="1"&gt;
</code></pre>
            </td>

          </tr>
        </tbody>
      </table>