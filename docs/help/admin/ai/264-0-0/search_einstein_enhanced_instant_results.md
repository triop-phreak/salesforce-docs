---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 816a795776483071d691ee4710a86616500e85bef9a064c7e4fa11902038d129
title: See Instant Actionable Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_einstein_enhanced_instant_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_einstein_enhanced_instant_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35693c1fc42d41de12fa01a319496ec6a3054bf09bcd527d9319244d70729cd2
description: The moment you put your cursor in the global search bar, you see suggested searches and record previews based on your recent activity. Use these results to easily access records. You can also complete actions, such as editing a record and accessing related quick links.
products:
  - Cross Cloud
release: "264"
---
# See Instant Actionable Results

The moment you put your cursor in the global search bar, you see suggested searches and record previews based on your recent activity. Use these results to easily access records. You can also complete actions, such as editing a record and accessing related quick links.

When you begin typing, search looks at all your recently viewed records, and matches against the record name and any searchable secondary field. The secondary field is a field you see under the record name. If no matches are found, a general search runs, matching against only the record name, unless the record name is an auto-number, like cases or work objects. For these types of auto-number fields, search results are based on the searchable secondary field.

![gllobal search box selected before typing search term](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/search_global_select_only.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_note.png)

Note Actionable record previews only appear for records with searchable objects.

Let’s review the results more closely.

![View of instant results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/search/images/search_ai_instant_results.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19034e65">You See:</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19034e68">What’s Included?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="You See:" class="slds-cell-wrap" style="vertical-align:top;" headers="d19034e65 ">Suggested searches based on what you enter (1)</td>

            <td data-label="What’s Included?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19034e68 ">These searches go across all searchable objects, and take you to the Top
              Results page. Results are also personalized based on your most recent
              activity.</td>

          </tr>
          <tr class="">
            <td data-label="You See:" class="slds-cell-wrap" style="vertical-align:top;" headers="d19034e65 ">Suggested record previews (2)</td>

            <td data-label="What’s Included?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19034e68 ">
              <p>Lists up to five records that have a name that matches your search term. The
                records shown include items from your most frequently used objects and items from
                the current object.</p>
              <p>To preview the record’s content, hover over a record. You can see up to 10 fields
                in the preview. To go right to the record page, select the record.</p>
              <p style="margin-bottom:0;">When you view a record, the record doesn’t initially display in the recent items
                list. To refresh the list for global search, click outside of the search bar then
                select it again. You can also reload the page.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="You See:" class="slds-cell-wrap" style="vertical-align:top;" headers="d19034e65 ">Record action buttons (3)</td>

            <td data-label="What’s Included?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19034e68 ">Actions from record pages and custom actions are now instantly
              accessible.</td>

          </tr>
          <tr class="">
            <td data-label="You See:" class="slds-cell-wrap" style="vertical-align:top;" headers="d19034e65 ">Related List Quick Links (4)</td>

            <td data-label="What’s Included?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19034e68 ">Go right to a record’s related lists. You can hover over any link to preview
              the contents before clicking a link.</td>

          </tr>
          <tr class="">
            <td data-label="You See:" class="slds-cell-wrap" style="vertical-align:top;" headers="d19034e65 ">Secondary field (5)</td>

            <td data-label="What’s Included?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19034e68 ">
              <p>When available, your global search results show a secondary field beneath
                the record name and next to the object type. This secondary field provides context
                to help you figure out whether the record is the one you’re looking for.</p>
              <p>For
                example, the company Acme Inc appears under one of the contact names, which helps
                you decide if it’s the person you’re looking for. The secondary field is the first
                eligible field in the search layout. Your admin can customize the search layout by
                choosing which record fields to show and the order of those fields in the layout.
                Those choices determine the secondary field.</p>
              <p style="margin-bottom:0;">Not all fields are eligible to
                be secondary fields.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="You See:" class="slds-cell-wrap" style="vertical-align:top;" headers="d19034e65 ">List views (6)</td>

            <td data-label="What’s Included?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19034e68 ">Find the right list views without going to a list views page. You can see
              suggested list views when you click in the search bar, and they update as you type.
              Hover over one to see a preview.</td>

          </tr>
          <tr class="">
            <td data-label="You See:" class="slds-cell-wrap" style="vertical-align:top;" headers="d19034e65 ">Stopwords</td>

            <td data-label="What’s Included?" class="slds-cell-wrap" style="vertical-align:top;" headers="d19034e68 ">
              <p>Stopwords such as how and to, are included in instant results for these
                objects:</p>
              <ul>
                <li>Account</li>

                <li>Campaign</li>

                <li>Case</li>

                <li>Contact</li>

                <li>Contract</li>

                <li>Custom objects</li>

                <li>Endorsement</li>

                <li>Fund</li>

                <li>Goal</li>

                <li>Lead</li>

                <li>Opportunity</li>

                <li>Order</li>

                <li>Reward</li>

                <li>Skill</li>

                <li>Topic</li>

                <li>User</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Secondary Field Usage and Limitations](https://help.salesforce.com/s/articleView?id=ai.search_lookup_faq_secondary_field_lex.htm&release=264.0.0&type=5 "The secondary field provides context to help you determine which record is the one you’re looking for. From the global search bar, the secondary field is beneath the record name and next to the object type. For lookups, it’s below the record name. Advanced lookup matches results against all searchable fields in a record, including the secondary field, while lookup suggestions don’t.")
- [Get Instant Results in Salesforce Classic](https://help.salesforce.com/s/articleView?id=ai.search_instant_results_cex.htm&release=264.0.0&type=5 "As you type in the global search bar, a list of suggested records appears. Use these instant results for quick record access. If you don’t see the record that you want in the list, perform a full search.")